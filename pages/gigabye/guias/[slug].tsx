import GuideArticle from "../../../components/guides/GuideArticle";
import { guideStaticPaths, guideStaticProps } from "../../../components/guides/registry";

export const getStaticPaths = guideStaticPaths("gigabye", "es");
export const getStaticProps = guideStaticProps("gigabye", "es");
export default GuideArticle;
