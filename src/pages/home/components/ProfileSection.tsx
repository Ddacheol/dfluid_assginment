import { Section } from "@/components/Section";
import { css } from "@emotion/react";
import { Typography } from "@mui/material";
import { shuffle } from "@/utils/common";
import { PROFILE_LIST } from "../constants";
import { useState } from "react";
import { DfLinkButton } from "@/components/ui/Button";
import { fadeIn, fadeUp } from "@/styles/animation";

export default function ProfileSection() {
  const [shuffledList] = useState(() => shuffle(PROFILE_LIST));

  return (
    <Section css={style.container}>
      <Typography variant="title" component={"h1"} css={fadeIn({ delay: 0.2 })}>
        Snap Photos and share like <br /> never before
      </Typography>
      <div className="profile-list">
        {shuffledList.map((item, index) => (
          <div
            className="profile-wrap"
            key={item.id}
            css={fadeUp({ delay: 0.6 + index * 0.15 })}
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
  container: () => css`
    padding-block: 120px 110px;

    .profile-list {
      display: flex;
      flex-direction: row;
      justify-content: space-between;
      column-gap: 20px;
      margin-top: 70px;

      @media (max-width: 600px) {
        flex-direction: column;
        row-gap: 40px;
      }

      .profile-wrap {
        flex: 1;
        display: flex;
        flex-direction: column;

        .profile-img {
          max-width: 108px;
          max-height: 108px;
        }

        .profile-title {
          margin-top: 40px;
        }

        .profile-desc {
          margin-top: 24px;
        }

        .profile-link {
          margin-top: 24px;
        }
      }
    }
  `,
};
