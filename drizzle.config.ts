import { defineConfig } from "drizzle-kit";
 
export default defineConfig({
  schema: "./utils/schema.js",
  out: "./drizzle",
  dialect: 'postgresql',
  dbCredentials: {
    url:'postgresql://neondb_owner:npg_jXvfFD5Z9MQK@ep-fancy-hat-a1pic0oo.ap-southeast-1.aws.neon.tech/ai_mocker?sslmode=require&channel_binding=require',
}});
