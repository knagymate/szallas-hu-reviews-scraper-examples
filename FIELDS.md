# Output fields of the Szallas.hu Reviews Scraper

Field names and types come from the dataset schema of the Actor. `a.b` is a nested field, `a[].b` is a field of every element in a list. Long examples are shortened.
Fields marked **personal** can identify a person, so they have no example here. Leave them out of your export if you don't need them.

| Field | Type | Description | Example |
|---|---|---|---|
| `recordType` | string | Type of record: individual guest review or item summary | `review` |
| `reviewId` | string or integer | Review ID on Szallas.hu | **personal** |
| `reviewDate` | string | Date of the review (YYYY-MM-DD) | `2026-12-22` |
| `reviewScore` | number | Score given by the guest, up to 10 | `10` |
| `reviewText` | string | Positive comment; repeats the negative one if the guest wrote only that | `Barátságos, segítőkész személyzet, a Hotel szépen…` |
| `negativeReviewText` | string | Negative comment, if there is one | `A szoba falai nagyon vékonyak voltak, nemcsak a folyosóról,…` |
| `reviewerName` | string | Guest type in Hungarian, on some reviews with the name of the guest | **personal** |
| `hotelRoomName` | string | Room type, missing on some older reviews | **personal** |
| `ratingLocaleId` | integer | Locale number of the review on Szallas.hu | `2` |
| `ratingCircleClass` | string | Score as a word, from `bad` to `excellent` | `excellent` |
| `ratingImageClass` | string | Guest type in English, without the name | **personal** |
| `rawReviewData` | object | Original review data, with the hotel's reply if there is one | **personal** |
| `rawHotelData` | object | Original data behind a summary record, including some reviews | **personal** |
| `groupCategories` | array | Number of reviews and average score by guest type, on summary records |  |
| `hotelSummary` | object | Totals of the hotel, on every record |  |
| `hotelSummary.url` | string | Start URL of the hotel | `https://szallas.hu/hotel-villa-volgy-eger` |
| `hotelSummary.id` | string | Hotel ID on Szallas.hu | `458637` |
| `hotelSummary.reviewCount` | integer | Number of reviews of the hotel | `3986` |
| `hotelSummary.reviewScore` | number | Overall score of the hotel | `9.1` |
| `hotelSummary.scoreDetails` | object | Average score by guest type, with Hungarian labels |  |
| `hotelSummary.guestCategories` | array | Number of reviews and average score by guest type | `{"guestCategoryName": "Összes értékelés",…` |
| `error` | string | Set on a summary record when the hotel could not be scraped, for example when it is not found on Szallas.hu |  |
