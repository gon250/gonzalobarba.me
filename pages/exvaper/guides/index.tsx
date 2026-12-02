import GuideIndex from "../../../components/guides/GuideIndex";
import { guideIndexStaticProps } from "../../../components/guides/registry";

export const getStaticProps = guideIndexStaticProps("exvaper", "en");
export default GuideIndex;
