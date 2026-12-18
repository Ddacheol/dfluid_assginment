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

export default function NewsletterSection() {
  const { data } = useRandomPhoto();
  const [email, setEmail] = useState("");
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
    <Section css={style.container(data.imgUrl)}>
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
  container: (imgUrl: string) => (theme: Theme) => css`
    text-align: center;
    padding-block: 152px;
    background:
      linear-gradient(
        ${theme.palette.background.overlay},
        ${theme.palette.background.overlay}
      ),
      url("${imgUrl}") center / cover no-repeat;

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
