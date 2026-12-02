import GuideArticle from "../../../components/guides/GuideArticle";
import { guideStaticPaths, guideStaticProps } from "../../../components/guides/registry";

export const getStaticPaths = guideStaticPaths("exvaper", "en");
export const getStaticProps = guideStaticProps("exvaper", "en");
export default GuideArticle;
