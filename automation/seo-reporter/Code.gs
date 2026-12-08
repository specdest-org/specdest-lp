/** Specdest SEO collector. Run as a Google user authorized for GSC, GA4 and the target Drive folder. */
const SEO_FOLDER_ID = '1LLQpR-5L-9nIIQNCy1N5s8kuyxhowGKb';
const GSC_SITE = 'sc-domain:specdest.com';
const GA4_PROPERTY_ID = '535665181';
const SEO_TZ = 'Asia/Tokyo';

function collectSeoDaily() {
  const propertyId = GA4_PROPERTY_ID;

  // Both providers can revise recent data. Retrieve the same completed days on reruns.
  // Three-day delay avoids using most provisional Google Search Console figures.
  const date = new Date();
  date.setDate(date.getDate() - 3);
  const day = Utilities.formatDate(date, SEO_TZ, 'yyyy-MM-dd');
  const gscUrl = 'https://searchconsole.googleapis.com/webmasters/v3/sites/' + encodeURIComponent(GSC_SITE) + '/searchAnalytics/query';
  const gaUrl = 'https://analyticsdata.googleapis.com/v1beta/properties/' + propertyId + ':runReport';
  const dates = {startDate: day, endDate: day};
  const organic = {filter: {fieldName: 'sessionSourceMedium', stringFilter: {value: 'google / organic', matchType: 'EXACT'}}};
  const result = {
    date: day,
    collectedAt: new Date().toISOString(),
    property: GSC_SITE,
    ga4PropertyId: propertyId,
    gscTotals: googlePost(gscUrl, {...dates, dimensions: ['date'], rowLimit: 10}),
    gscQueryPages: googlePost(gscUrl, {...dates, dimensions: ['query', 'page'], rowLimit: 25000}),
    ga4OrganicLandingPages: googlePost(gaUrl, {
      dateRanges: [dates], dimensions: [{name: 'landingPage'}],
      metrics: [{name: 'sessions'}, {name: 'engagedSessions'}],
      dimensionFilter: organic, limit: '10000'
    }),
    ga4OrganicContactSubmits: googlePost(gaUrl, {
      dateRanges: [dates], dimensions: [{name: 'landingPage'}],
      metrics: [{name: 'eventCount'}],
      dimensionFilter: {andGroup: {expressions: [organic, {filter: {fieldName: 'eventName', stringFilter: {value: 'contact_submit', matchType: 'EXACT'}}}]}},
      limit: '10000'
    })
  };
  const folder = DriveApp.getFolderById(SEO_FOLDER_ID);
  const filename = day + '.json';
  const existing = folder.getFilesByName(filename);
  const content = JSON.stringify(result, null, 2);
  if (existing.hasNext()) {
    const file = existing.next();
    file.setContent(content);
    if (existing.hasNext()) throw new Error('Duplicate report files exist for ' + day);
  } else {
    folder.createFile(filename, content, MimeType.PLAIN_TEXT);
  }
  console.log('Saved SEO report: ' + filename);
}

function googlePost(url, body) {
  const response = UrlFetchApp.fetch(url, {
    method: 'post', contentType: 'application/json',
    payload: JSON.stringify(body),
    headers: {Authorization: 'Bearer ' + ScriptApp.getOAuthToken()},
    muteHttpExceptions: true
  });
  if (response.getResponseCode() !== 200) {
    let detail = response.getContentText().slice(0, 1200);
    try {
      const error = JSON.parse(detail).error;
      if (error) detail = [error.status, error.message].filter(Boolean).join(': ');
    } catch (_) { /* Preserve non-JSON API error detail. */ }
    throw new Error('Google reporting API returned HTTP ' + response.getResponseCode() + ' for ' + url.split('?')[0] + ': ' + detail);
  }
  return JSON.parse(response.getContentText());
}

/** One-time editor setup: validate data collection before scheduling daily execution. */
function setupSeoReporting() {
  collectSeoDaily();
  installDailyTrigger();
  console.log('SEO reporting initialized; daily trigger installed.');
}

function installDailyTrigger() {
  ScriptApp.getProjectTriggers().filter(t => t.getHandlerFunction() === 'collectSeoDaily')
    .forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('collectSeoDaily').timeBased().everyDays(1).atHour(9).inTimezone(SEO_TZ).create();
}
