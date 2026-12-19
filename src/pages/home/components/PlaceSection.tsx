import { Section } from "@/components/Section";
import { css, type Theme } from "@emotion/react";
import { Typography } from "@mui/material";
import { DfRadioGroup } from "@/components/ui/RadioGroup";
import { DfRangeSlider } from "@/components/ui/RangeSlider";
import { useMemo, useState } from "react";
import {
  PLACE_LIST,
  CONTINENTS,
  YEARS,
  type Continent,
  type YearRange,
} from "@/pages/home/constants";
import { DfWarningIcon } from "@/components/ui/Icon";
import { fadeIn, fadeUp } from "@/styles/animation";
import useInView from "@/hooks/use-in-view";

export default function PlaceSection() {
  const [continent, setContinent] = useState<Continent>("All");
  const [yearRange, setYearRange] = useState<YearRange>([1000, 1300]);
  const { ref, isVisible } = useInView();

  const filteredList = useMemo(() => {
    return PLACE_LIST.filter(
      (item) =>
        (continent === "All" || continent === item.continent) &&
        yearRange[0] <= item.year &&
        yearRange[1] >= item.year,
    );
  }, [continent, yearRange]);

  return (
    <Section ref={ref} css={style.container}>
      <Typography
        variant="title"
        component={"h2"}
        css={fadeIn({ delay: 0.2, isVisible })}
      >
        Duis tincidunt ut ligula vitae mollis.
      </Typography>
      <div
        className="place-filter-wrap"
        css={fadeUp({ delay: 0.65, isVisible })}
      >
        <DfRadioGroup
          className="place-radio-group"
          name="region"
          list={CONTINENTS}
          value={continent}
          onChange={setContinent}
        />
        <DfRangeSlider
          className="place-range-slider"
          list={YEARS}
          value={yearRange}
          onChange={setYearRange}
        />
      </div>
      <div
        className="place-card-wrap"
        css={fadeUp({ delay: 1.1, isVisible })}
      >
        {filteredList.map((item) => (
          <div className="place-card" key={item.id}>
            <div className="place-title-wrap">
              <Typography className="place-title" component={"h3"}>
                {item.region}
              </Typography>
              <Typography className="place-year">{item.year}</Typography>
            </div>
            <img className="place-img" src={item.imgUrl} alt={item.region} />
            <Typography
              className="place-description"
              variant="bodySm"
              component={"p"}
            >
              {item.description}
            </Typography>
          </div>
        ))}
        {filteredList.length === 0 && (
          <div className="place-no-data">
            <DfWarningIcon width={72} height={72} />
            <Typography className="" variant="titleSm" component="h3">
              No places found
            </Typography>
            <Typography variant="bodySm" component={"p"}>
              Try a different continent or year range.
            </Typography>
          </div>
        )}
      </div>
    </Section>
  );
}

const style = {
  container: (theme: Theme) => css`
    padding-block: 120px 80px;

    ${theme.breakpoints.down("lg")} {
      padding-block: var(--section-padding);
    }

    .place-filter-wrap {
      display: flex;
      flex-wrap: nowrap;
      align-items: center;
      gap: 20px;
      margin-top: 60px;

      ${theme.breakpoints.down("md")} {
        margin-top: 40px;
      }

      ${theme.breakpoints.down("sm")} {
        /* flex-direction: column; */
        flex-wrap: wrap;
      }

      .place-radio-group {
        ${theme.breakpoints.down("md")} {
          flex: 1;
        }

        /* ${theme.breakpoints.down("sm")} {
          flex: none;
          width: 100%;
        } */
      }

      .place-range-slider {
        flex: 1;
        max-width: 408px;

        ${theme.breakpoints.down("md")} {
          max-width: 100%;
        }

        ${theme.breakpoints.down("sm")} {
          flex-basis: 200px;
        }
      }
    }

    .place-card-wrap {
      display: flex;
      flex-direction: row;
      justify-content: flex-start;
      gap: 40px;
      margin-top: 68px;
      margin-inline: calc(-1 * var(--section-padding));
      padding-inline: var(--section-padding);
      overflow-x: auto;
      scrollbar-width: none;

      ${theme.breakpoints.down("md")} {
        gap: 25px;
        margin-top: 45px;
      }

      ${theme.breakpoints.down("sm")} {
        gap: clamp(15px, 4vw, 40px);
      }

      &::-webkit-scrollbar {
        display: none;
      }

      .place-card {
        flex: none;
        padding: 15px 20px 20px;
        max-width: 400px;
        background: ${theme.palette.background.card};
        border-radius: 10px;

        ${theme.breakpoints.down("md")} {
          max-width: 350px;
          border-radius: 7px;
        }

        ${theme.breakpoints.down("sm")} {
          width: 100%;
        }

        .place-title-wrap {
          display: flex;
          justify-content: space-between;
          align-items: center;

          .place-title {
            font-weight: 700;
          }
        }

        .place-img {
          display: block;
          margin-top: 10px;
          width: 100%;
          aspect-ratio: 360 / 227;
          object-fit: cover;
          border-radius: 5px;
        }

        .place-description {
          margin-top: 20px;
          display: -webkit-box;
          -webkit-box-orient: vertical;
          -webkit-line-clamp: 6;
          line-height: 1.2;
          overflow: hidden;
        }
      }

      .place-no-data {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        gap: 5px;
        padding: 20px;
        width: 100%;
        min-height: 415px;

        > h3 {
          color: #555555;
        }
      }
    }
  `,
};
