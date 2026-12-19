import { Section } from "@/components/Section";
import { DfIconButton } from "@/components/ui/Button";
import { DfSendIcon } from "@/components/ui/Icon";
import { DfFormHelperText, DfInput, DfInputLabel } from "@/components/ui/Input";
import type { InputStatus } from "@/types/ui";
import type { Theme } from "@emotion/react";
import { css } from "@emotion/react";
import { InputAdornment, Typography } from "@mui/material";
import useRandomPhoto from "../hooks/use-random-photo";
import { useState } from "react";
import { EMAIL_REGEX } from "../constants";
import { fadeIn } from "@/styles/animation";
import mockBg from "@/assets/image/mock.jpg";
import useInView from "@/hooks/use-in-view";

export default function NewsletterSection() {
  const { data, isFetched, isError } = useRandomPhoto();
  const { ref, isVisible } = useInView();
  const [email, setEmail] = useState<string>("");
  const [isImgLoaded, setIsImgLoaded] = useState<boolean>(false);
  const isAllLoaded = isFetched && isVisible && isImgLoaded;

  const status: InputStatus = !email
    ? "default"
    : EMAIL_REGEX.test(email)
      ? "valid"
      : "invalid";

  const handleChangeInput = (
    e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>,
  ) => {
    setEmail(e.target.value.trim());
  };

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status !== "valid") return;
    alert("submit success");
  };

  return (
    <Section ref={ref} css={style.container}>
      <div
        className="newsletter-bg"
        css={fadeIn({
          delay: 0.3,
          duration: 1.6,
          isVisible: isAllLoaded,
        })}
      >
        <img
          src={isError ? mockBg : data.imgUrl}
          alt={data.alt}
          onLoad={() => setIsImgLoaded(true)}
          onError={(e) => {
            if (e.currentTarget.getAttribute("src") !== mockBg) {
              e.currentTarget.src = mockBg;
            }
          }}
        />
      </div>
      <Typography
        className="newsletter-title"
        variant="titleSm"
        component={"h2"}
      >
        Duis tincidunt ut ligula vitae mollis.
      </Typography>
      <Typography className="newsletter-desc" variant="body" component={"p"}>
        There are many variations of passages of Lorem Ipsum available, but the
        majority have suffered alteration in some form, by injected humour, or
        randomised words which don't look even slightly believable. If you are
        going to use a passage of Lorem Ipsum, you need to be sure there isn't
        anything embarrassing hidden in the middle of text. All the Lorem Ipsum
        generators on the Internet tend to repeat predefined chunks as
        necessary.
      </Typography>
      <div className="newsletter-actions">
        <Typography
          className="newsletter-caption"
          variant="bodySm"
          component={"p"}
        >
          Sed ut perspiciatis unde omnis iste natus error sit voluptatem
          accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae
          ab illo inventore.
        </Typography>
        <form className="newsletter-form" onSubmit={handleSubmit}>
          <DfInputLabel className="newsletter-label" htmlFor="newsletter-input">
            Subscribe to our newsletter
          </DfInputLabel>
          <DfInput
            status={status}
            className="newsletter-input"
            id="newsletter-input"
            placeholder="Enter your email"
            fullWidth
            value={email}
            onChange={handleChangeInput}
            endAdornment={
              <InputAdornment position="end">
                <DfIconButton type="submit" disabled={status !== "valid"}>
                  <DfSendIcon width={32} height={32} />
                </DfIconButton>
              </InputAdornment>
            }
          />
          {status === "invalid" && (
            <DfFormHelperText className="newsletter-helper">
              Please enter a valid email!
            </DfFormHelperText>
          )}
        </form>
      </div>
    </Section>
  );
}

const style = {
  container: (theme: Theme) => css`
    position: relative;
    z-index: 0;
    background-color: ${theme.palette.text.primary};
    text-align: center;
    padding-block: 152px;

    ${theme.breakpoints.down("lg")} {
      padding-block: var(--section-padding);
    }

    .newsletter-bg {
      position: absolute;
      inset: 0;
      z-index: -1;

      img {
        display: block;
        width: 100%;
        height: 100%;
        object-fit: cover;
      }

      &::after {
        content: "";
        position: absolute;
        inset: 0;
        background-color: ${theme.palette.background.overlay};
      }
    }

    .newsletter-title {
      color: ${theme.palette.text.inverse.primary};
    }

    .newsletter-desc {
      margin-top: 23px;
      color: ${theme.palette.text.inverse.secondary};
    }

    .newsletter-actions {
      margin-top: 32px;
      padding-top: 32px;
      border-top: solid 1px rgba(255, 255, 255, 0.5);

      .newsletter-caption {
        color: ${theme.palette.text.inverse.tertiary};
      }

      .newsletter-form {
        position: relative;
        margin-top: 95px;
        max-width: 500px;
        margin-inline: auto;

        .newsletter-input {
          margin-top: 16px;
        }

        .newsletter-helper {
          position: absolute;
          inset: auto;
        }
      }
    }
  `,
};
