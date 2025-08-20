import Head from "next/head";

const Authenticated = ({ children, title }) => {
  const defaultTitle = "Rent Car";
  const pageTitle = title ? `${title} | ${defaultTitle}` : defaultTitle;
  return (
    <>
      <Head>
        <title>{pageTitle}</title>
      </Head>
      <main>{children}</main>
    </>
  );
};

export default Authenticated;
