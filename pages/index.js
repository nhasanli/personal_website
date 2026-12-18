import Head from "next/head";
import Layout from "../components/layout";

// Temporary holding page while the site is redesigned.
// The previous homepage rendered <Header /> inside <Container />; restore it with:
//   git show 00f9775:pages/index.js > pages/index.js
export default function Index() {
  return (
    <Layout>
      <Head>
        <title>Nijat Hasanli</title>
      </Head>
      <div className="min-h-screen flex items-center justify-center px-5">
        <p className="text-2xl md:text-4xl font-bold tracking-tight">
          Undergoing Looksmaxxing
        </p>
      </div>
    </Layout>
  );
}
