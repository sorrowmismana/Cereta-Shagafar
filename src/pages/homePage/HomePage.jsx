import "./HomePage.css"
import LandingHero from "../../components/LandingHero/LandingHero";
import { factions } from "../../data/Faction";
import { articles } from "../../data/Article";
import FactionCard from "../../components/FactionCard/FactionCard";
import ArticleCard from "../../components/ArticleCard/ArticleCard";

function HomePage(){

    const hakubatu = factions.find(function(h){
        return h.id = "hakubatu";
    });

    const shagafar = factions.find(function(s){
        return s.id = "shagafar";
    });

    const bambooJerky = articles.find(function(b){
        return b.id = "bambooJerky"
    });

    const lohtikhar = articles.find(function(l){
        return l.id = "lohtikhar"
    });
    return(
        <div className="homePage">
            <LandingHero></LandingHero>
            
        </div>
    );
}

export default HomePage