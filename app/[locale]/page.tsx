import { HomeView } from "@/components/pages/home/home-view";
import { QuebecHomeView } from "@/components/quebec/home-view";
import { isQuebec } from "@/lib/market";



export default async function Home() {
    return isQuebec ? <QuebecHomeView /> : <HomeView />;
}
