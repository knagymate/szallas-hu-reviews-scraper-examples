# Szallas.hu Reviews Scraper: Python & JavaScript examples

Download guest reviews of hotels on Szallas.hu, the Hungarian booking site, as JSON, CSV or Excel, with the score, the comments and the hotel's average by guest type.

These examples use the [Szallas.hu Reviews Scraper](https://apify.com/knagymate/szallas-reviews-scraper), a hosted Actor on Apify. You need a free Apify account and an API token; you don't have to host anything. The repository holds client examples only, the Actor itself runs on Apify.

> **Disclosure:** I am the author and maintainer of this Actor. This project is independent and is not affiliated with or endorsed by Szallas.hu.

## What you get

- Score and date of every review, and the room type where Szallas.hu shows it
- The guest's comment, and the negative comment in its own field
- Hotel summary on every review: overall score, number of reviews and the average by guest type (young couples, families, friends, solo travellers...)
- Sort by newest, oldest, highest or lowest score
- A cutoff date for scheduled runs that only pick up new reviews

All fields are described in [FIELDS.md](FIELDS.md). [sample/sample.csv](sample/sample.csv) has 60 real rows. Names, IDs, profile links and reply texts of people are removed, dates are cut to the day and long texts are shortened.

## Who it is for

- **Hotels in Hungary:** read what guests complain about, and compare your scores with the hotels around you
- **Hotel chains and agencies:** follow new reviews of several properties in one dataset
- **Tourism researchers:** compare how couples, families and solo travellers rate the same places
- **NLP and sentiment research:** Hungarian texts with a score as the label

## Quick start

Set your token first. You find it in the [Apify Console](https://console.apify.com/settings/integrations).

```bash
export APIFY_TOKEN=your_token
```

### Python

Needs Python 3.10 or newer: `apify-client` 3 doesn't install on older versions, such as the Python 3.9 that comes with macOS.

```bash
cd examples
pip install -r requirements.txt
python quickstart.py
```

```python
import os
from decimal import Decimal

from apify_client import ApifyClient

client = ApifyClient(os.environ["APIFY_TOKEN"])

run_input = {
    "startUrls": [
        {
            "url": "https://szallas.hu/hotel-villa-volgy-eger"
        }
    ],
    "maxReviewsPerHotel": 20,
    "alwaysReturnSummary": False
}

# max_total_charge_usd stops the run before it can cost more than this.
run = client.actor("knagymate/szallas-reviews-scraper").call(run_input=run_input, max_total_charge_usd=Decimal("0.50"))

for item in client.dataset(run.default_dataset_id).iterate_items():
    print(item.get("reviewDate"), item.get("reviewScore"), item.get("reviewText"))

print("Dataset ID for to_csv.py:", run.default_dataset_id)
```

### JavaScript

```bash
cd examples
npm install
node quickstart.js
```

```js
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
```

### Save as CSV or Excel

```bash
python to_csv.py <dataset ID> results.csv
python to_csv.py <dataset ID> results.xlsx
```

## What it costs

You pay per result plus a small start fee. ~1,000 reviews ≈ $4.00 on the Free plan.

| Results | Free plan | Gold plan and above, about |
|---|---|---|
| 50 reviews | $0.20 | $0.10 |
| 1,000 reviews | $4.00 | $2.00 |
| 10,000 reviews | $40.00 | $20.00 |

Prices as of December 2026; the [Store page](https://apify.com/knagymate/szallas-reviews-scraper) always shows the current ones. The examples stop at 50 reviews, and the quick start scripts also set a $0.50 limit per run.

## Use cases

Paste one of these inputs into the Actor's JSON input in Apify Console, or use it as the input in the scripts above. The dates are examples, so set your own.

| Use case | What it does | Input | Store |
|---|---|---|---|
| Read the newest reviews of a hotel | The 50 newest reviews of one hotel, with score, comments, date and room type. | [latest-reviews.json](examples/latest-reviews.json) | [Run it](https://apify.com/knagymate/szallas-reviews-scraper) |
| Monitor new reviews | Only reviews written on or after the cutoff date, for four hotels. Move the date forward on every scheduled run. A hotel without new reviews returns one summary record. | [monitor-new-reviews.json](examples/monitor-new-reviews.json) | [Run it](https://apify.com/knagymate/szallas-reviews-scraper) |
| Find complaints | The lowest scores first. Read `negativeReviewText` to see what went wrong. | [find-complaints.json](examples/find-complaints.json) | [Run it](https://apify.com/knagymate/szallas-reviews-scraper) |
| Start from the oldest reviews | The first 50 reviews of a hotel in date order, to see how it was rated in its early years. | [oldest-reviews.json](examples/oldest-reviews.json) | [Run it](https://apify.com/knagymate/szallas-reviews-scraper) |
| Compare two hotels | Two hotels in Hajdúszoboszló in one run, 25 newest reviews each. Group the results by `hotelSummary.url`. | [compare-hotels.json](examples/compare-hotels.json) | [Run it](https://apify.com/knagymate/szallas-reviews-scraper) |
| Compare scores by guest type | One summary record for each of 15 hotels and no review records, because the cutoff date is in the future. `hotelSummary.scoreDetails` has the average by guest type, with Hungarian labels. | [scores-by-guest-type.json](examples/scores-by-guest-type.json) | [Run it](https://apify.com/knagymate/szallas-reviews-scraper) |

## FAQ

**Which links work?** Hotel pages on Szallas.hu, for example `https://szallas.hu/hotel-villa-volgy-eger`. Search pages, city pages and hotel names don't work. Open the link in your browser first: Szallas.hu forwards some outdated links to a city page, and then the results can belong to another hotel.

**What are the limits?** `maxReviewsPerHotel` is the number of reviews per hotel; it is 100 by default. Several hotels can go into one run. With `alwaysReturnSummary` on, which is the default, every hotel also returns one summary record, and it counts as a result.

**Can I combine the cutoff date with any sort order?** Use `cutoffDate` with `newestFirst`. The run stops at the first review older than the date, so other orders can miss reviews.

**What is in `reviewText` and `reviewerName`?** `reviewText` is the positive comment. If the guest wrote only a negative one, it repeats `negativeReviewText`. `reviewerName` is the guest type in Hungarian, such as `Fiatal pár` (young couple), and on some reviews also the name of the guest, so treat it as personal data. `rawReviewData` and `rawHotelData` can hold the same names. Texts are not translated.

**Why do I see the same review twice?** This can happen when you sort by score, because many reviews share the same score. Keep one row per `reviewId`, or sort by date.

**Which formats can I export?** JSON, CSV, Excel, XML, HTML and RSS from Apify Console or the API, or CSV and Excel with `to_csv.py`.

**How fresh is the data?** Every run reads the site when it starts, so the results show what was public at that moment. Schedule the Actor in Apify Console to keep a dataset current. The sample file is a fixed snapshot.

**Am I allowed to use the data?** The Actor returns publicly visible data. You are responsible for complying with the terms of Szallas.hu and with the privacy laws that apply to you, especially if you store fields marked as personal in FIELDS.md.

## Related Actors by the same author

- [Szallas.hu Hotel Scraper](https://apify.com/knagymate/szallas-scraper): hotel, apartment and guest house prices on Szallas.hu, with English field names.
- [HRS Reviews Scraper](https://apify.com/knagymate/hrs-reviews-scraper): hotel reviews from HRS, with separate positive and negative comments and category ratings.
- [Kurzurlaub Reviews Scraper](https://apify.com/knagymate/kurzurlaub-reviews-scraper): German hotel reviews from Kurzurlaub.de, with category scores and hotelier replies.
- [TripAdvisor Reviews Scraper](https://apify.com/knagymate/tripadvisor-reviews-scraper): hotel, restaurant and attraction reviews from TripAdvisor, with exact timestamps and owner replies.

## License

The example code is available under the [MIT license](LICENSE). The license does not cover the sample data in `sample/` or the Apify Actor itself. Sample data is included only to show the output format.
