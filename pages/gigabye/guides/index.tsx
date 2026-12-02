import GuideIndex from "../../../components/guides/GuideIndex";
import { guideIndexStaticProps } from "../../../components/guides/registry";

export const getStaticProps = guideIndexStaticProps("gigabye", "en");
export default GuideIndex;
