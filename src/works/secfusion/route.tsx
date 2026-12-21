import { WorkPage, workHandle, workMeta } from "~/components/work/WorkPage";
import { story } from "./story";

const id = "secfusion";
export const handle = workHandle(id, story);
export const meta = () => workMeta(id, story);

export default function Route() {
  return <WorkPage id={id} story={story} />;
}
