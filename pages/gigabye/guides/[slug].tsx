import GuideArticle from "../../../components/guides/GuideArticle";
import { guideStaticPaths, guideStaticProps } from "../../../components/guides/registry";

export const getStaticPaths = guideStaticPaths("gigabye", "en");
export const getStaticProps = guideStaticProps("gigabye", "en");
export default GuideArticle;
