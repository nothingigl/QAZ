import { defaultLocale,site } from "@/lib/content";
export default function Entry(){return <><meta httpEquiv="refresh" content={`0;url=/${defaultLocale}`}/><main className="error-page"><h1>{site.name}</h1><a className="button" href={`/${defaultLocale}`}>Открыть сайт →</a></main></>;}
