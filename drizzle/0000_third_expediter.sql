CREATE TABLE "posts" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"desc'iption" text NOT NULL,
	CONSTRAINT "posts_desc'iption_unique" UNIQUE("desc'iption")
);
