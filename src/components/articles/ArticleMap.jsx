import "./ArticleMap.scss"
import React from "react"
import Article from "/src/components/articles/base/Article.jsx"

function ArticleMap({ dataWrapper }) {
    const mapUrl = dataWrapper.orderedItems[0].link.href

    return (
        <Article id={dataWrapper.uniqueId}
                 type={Article.Types.SPACING_DEFAULT}
                 dataWrapper={dataWrapper}
                 className={`article-map`}>
            <figure className={`article-map-figure`}>
                <iframe
                    src={mapUrl}
                    title="Map showing Badulla, Sri Lanka"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen/>
            </figure>
        </Article>
    )
}

export default ArticleMap
