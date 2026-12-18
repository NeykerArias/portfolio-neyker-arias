import Link from 'next/link';
export default function Page(){return <section className="pageTop"><span className="label">Error 404</span><h1 style={{margin:'30px 0 50px'}}>This route is<br/>off the map.</h1><Link className="btn" href="/">Back to home</Link><div style={{height:160}}/></section>}
