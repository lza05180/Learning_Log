DROP INDEX IF EXISTS "lessons_lesson_date_unique";--> statement-breakpoint
ALTER TABLE "lessons" ADD COLUMN IF NOT EXISTS "student_name" text DEFAULT '황채윤' NOT NULL;--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS "lessons_student_date_unique" ON "lessons" USING btree ("student_name","lesson_date");
