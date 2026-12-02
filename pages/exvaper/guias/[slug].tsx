import GuideArticle from "../../../components/guides/GuideArticle";
import { guideStaticPaths, guideStaticProps } from "../../../components/guides/registry";

export const getStaticPaths = guideStaticPaths("exvaper", "es");
export const getStaticProps = guideStaticProps("exvaper", "es");
export default GuideArticle;
