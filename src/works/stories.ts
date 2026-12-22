// Every work's story, by the work's id. Used where all stories are needed at once (the plain-text versions).
import type { Story } from "~/content/types";
import { story as aixplain } from "./aixplain/story";
import { story as argosai } from "./argosai/story";
import { story as blackkite } from "./blackkite/story";
import { story as go4 } from "./go4/story";
import { story as secfusion } from "./secfusion/story";
import { story as socradar } from "./socradar/story";

export const stories: Record<string, Story> = { aixplain, argosai, socradar, secfusion, blackkite, go4 };
