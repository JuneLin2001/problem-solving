import type { ReactNode } from "react";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import Layout from "@theme/Layout";
import { HomepageHeader } from "../components/HomepageHeader";
import { ProblemList } from "../components/ProblemList";

export default function Home(): ReactNode {
  const { siteConfig } = useDocusaurusContext();
  return (
    <Layout
      title={`Hello from ${siteConfig.title}`}
      description="LeetCode and Codewars solutions"
    >
      <HomepageHeader />
      <main>
        <ProblemList />
      </main>
    </Layout>
  );
}
