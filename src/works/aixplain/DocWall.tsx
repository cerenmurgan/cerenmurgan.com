import { Image } from "~/components/media/Image";
import { sizes } from "~/lib/media";
import styles from "./Walls.module.css";

const proposal = (page: number) => `Technical_Proposal_Template-${String(page).padStart(2, "0")}`;
/* Dec 17: every page that looks good, each once: proposal cover, contents, tables, pricing, the generic doc template,
   case study, community story and PRFAQ. Only pages with finished content (no "Content goes here"). */
const COLUMNS = [
  [proposal(2), proposal(3)],
  ["Community_story_template_1-1", proposal(5)],
  ["Document_template_3-1", proposal(4)],
  ["Case_study_content_template-1", "PRFAQ_template_original-1"],
];

/** The Docs templates: eight pages in four staggered columns of two, on a light stage. */
export function DocWall() {
  return (
    <div className={styles.wall}>
      <div
        className={`${styles.docs} rounded-xl clip`}
        role="img"
        aria-label="Pages from the Docs templates: the proposal cover, contents, tables and pricing, and the case study template"
      >
        {COLUMNS.map((column) => (
          <div key={column[0]}>
            {column.map((file) => (
              <Image key={file} src={`/assets/aix/docs/${file}.jpg`} alt="" sizes={sizes(1 / 4)} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
