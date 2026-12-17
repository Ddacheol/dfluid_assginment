// import { useState } from "react";
import { Section } from "@/components/Section";
// import CustomYearRangePicker from "./components/CustomYearRangePicker";
// import YearRangePicker, { type YearRange } from "./components/YearRangePicker";
import ProfileSection from "./components/ProfileSection";
import NewsletterSection from "./components/NewsletterSection";

export default function Home() {
  // const [years, setYears] = useState<YearRange>([1000, 1300]);
  // const [customYears, setCustomYears] = useState<YearRange>([1000, 1300]);

  return (
    <main>
      <ProfileSection />
      <NewsletterSection />
      <Section
        css={{
          paddingTop: 120,
          display: "grid",
          gridTemplateColumns: "1fr",
          gap: 24,
        }}
      >
        {/* <YearRangePicker value={years} onChange={setYears} />
        <CustomYearRangePicker value={customYears} onChange={setCustomYears} /> */}
      </Section>
    </main>
  );
}
