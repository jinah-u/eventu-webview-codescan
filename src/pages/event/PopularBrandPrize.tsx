import useSearchQuery from "../../queries/useSearchQuery";

const PopularBrandPrize = () => {
    const popularKeywords = useSearchQuery.useGetPopularKeywords();
    console.log(popularKeywords.data )
    return <></>
}

export default PopularBrandPrize