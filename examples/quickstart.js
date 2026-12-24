// Run the Actor once and print the results.
//
// npm install
// export APIFY_TOKEN=<your token from https://console.apify.com/settings/integrations>
// node quickstart.js

import { ApifyClient } from 'apify-client';

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });

const input = {
  startUrls: [
    {
      url: "https://szallas.hu/hotel-villa-volgy-eger"
    }
  ],
  maxReviewsPerHotel: 20,
  alwaysReturnSummary: false
};

// maxTotalChargeUsd stops the run before it can cost more than this.
const run = await client.actor('knagymate/szallas-reviews-scraper').call(input, { maxTotalChargeUsd: 0.5 });

const { items } = await client.dataset(run.defaultDatasetId).listItems();
for (const item of items) {
  console.log(item.reviewDate, item.reviewScore, item.reviewText);
}
