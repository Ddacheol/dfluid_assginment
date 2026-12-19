import { Section } from "@/components/Section";
import { css } from "@emotion/react";
import { Typography } from "@mui/material";
import { shuffle } from "@/utils/common";
import { PROFILE_LIST } from "../constants";
import { useState } from "react";
import { DfLinkButton } from "@/components/ui/Button";
import { fadeIn, fadeUp } from "@/styles/animation";
import type { Theme } from "@emotion/react";

export default function ProfileSection() {
  const [shuffledList] = useState(() => shuffle(PROFILE_LIST));

  return (
    <Section css={style.container}>
      <Typography variant="title" component={"h1"} css={fadeIn({ delay: 0.2 })}>
        Snap Photos and share like <br className="mo-hidden" /> never before
      </Typography>
      <div className="profile-list">
        {shuffledList.map((item, index) => (
          <div
            className="profile-wrap"
            key={item.id}
            css={fadeUp({ delay: 0.75 + index * 0.4 })}
          >
            <img
              className="profile-img"
              src={item.imgUrl}
              alt={`profile${item.id}`}
            />
            <Typography
              className="profile-title"
              variant="titleSm"
              component={"h2"}
            >
              {item.title}
            </Typography>
            <Typography className="profile-desc" variant="body" component={"p"}>
              {item.description}
            </Typography>
            <DfLinkButton
              className="profile-link"
              href={item.linkUrl}
              target="_blank"
            >
              LEARN MORE
            </DfLinkButton>
          </div>
        ))}
      </div>
    </Section>
  );
}

const style = {
  container: (theme: Theme) => css`
    padding-block: 120px 110px;

    ${theme.breakpoints.down("lg")} {
      padding-block: var(--section-padding);
    }

    .mo-hidden {
      display: block;

      ${theme.breakpoints.down("sm")} {
        display: none;
      }
    }

    .profile-list {
      display: flex;
      flex-direction: row;
      justify-content: space-between;
      gap: 20px;
      margin-top: 70px;

      ${theme.breakpoints.down("md")} {
        margin-top: 40px;
      }

      ${theme.breakpoints.down("sm")} {
        flex-direction: column;
        gap: 30px;
        margin-top: 30px;
      }

      .profile-wrap {
        flex: 1;
        display: flex;
        flex-direction: column;

        ${theme.breakpoints.down("sm")} {
          align-items: center;
          text-align: center;
        }

        .profile-img {
          width: 108px;
          height: 108px;
        }

        .profile-title {
          margin-top: 40px;

          ${theme.breakpoints.down("md")} {
            margin-top: 20px;
          }
        }

        .profile-desc {
          flex: 1;
          margin-top: 24px;

          ${theme.breakpoints.down("md")} {
            margin-top: 10px;
          }
        }

        .profile-link {
          margin-top: 24px;

          ${theme.breakpoints.down("md")} {
            margin-top: 10px;
          }
        }
      }
    }
  `,
};
