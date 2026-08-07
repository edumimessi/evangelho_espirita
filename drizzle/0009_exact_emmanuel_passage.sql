DELETE older
FROM `emmanuel_comments` AS older
INNER JOIN `emmanuel_comments` AS newer
  ON older.`bookAbbrev` = newer.`bookAbbrev`
  AND older.`chapter` = newer.`chapter`
  AND older.`verseStart` = newer.`verseStart`
  AND older.`verseEnd` = newer.`verseEnd`
  AND older.`id` < newer.`id`;
--> statement-breakpoint
CREATE UNIQUE INDEX `emmanuel_passage_unique`
ON `emmanuel_comments` (`bookAbbrev`, `chapter`, `verseStart`, `verseEnd`);
