import GuideIndex from "../../../components/guides/GuideIndex";
import { guideIndexStaticProps } from "../../../components/guides/registry";

export const getStaticProps = guideIndexStaticProps("gigabye", "es");
export default GuideIndex;
