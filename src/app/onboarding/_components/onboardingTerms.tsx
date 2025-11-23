"use client";

import { useEffect, useRef, useState } from "react";
import { PlusJakartaSans } from "@/fonts";
import { PrimaryBtn, PrimaryBtnGreen } from "@/components/buttons";
import { OnboardingTermsProps } from "@/types/types";
import Popup from "@/components/popup/popup";

export const OnboardingTerms = (props: OnboardingTermsProps) => {
  const { handleAcceptTerms, handleRejectTerms } = props;

  const [isScrolledToBottom, setIsScrolledToBottom] = useState(false);
  const termsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (termsRef.current) {
        const { scrollTop, scrollHeight, clientHeight } = termsRef.current;
        const isBottom = scrollTop + clientHeight >= scrollHeight - 10; // slight buffer
        setIsScrolledToBottom(isBottom);
      }
    };

    const termsElement = termsRef.current;
    if (termsElement) {
      termsElement.addEventListener("scroll", handleScroll);
      return () => termsElement.removeEventListener("scroll", handleScroll);
    }
  }, []);

  return (

    <Popup>
      <h1
        className={`${PlusJakartaSans.className} text-xl text-fontColor2 font-normal text-center leading-[30px]`}
      >
        TERMS AND CONDITIONS
      </h1>

      <div
        className="overflow-y-auto h-[300px] mt-3 mx-auto max-[700px]:w-full"
        ref={termsRef}
      >
        <div>
          <header>
            <h1
              className={`${PlusJakartaSans.className} text-2xl text-fontColor2 font-medium`}
            >
              BidSmart™ Terms and Conditions
            </h1>
            <p
              className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
            >
              <strong>Last Updated:</strong> May 7th, 2025
            </p>
          </header>

          <section className="mt-5">
            <p
              className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
            >
              These Terms (the ‘Terms’) constitute a legally binding agreement
              made between you, whether personally or on behalf of an entity
              (‘you’) and BidSmart™ (“Company,” “we,” “us,” or “our”),
              concerning your access to and use of the BidSmart™ website as well
              as any related media form, media channel, mobile website, or
              mobile application (collectively, the ‘Site’).
            </p>
            <p
              className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px] mt-5`}
            >
              By accessing the Site, you agree that you have read, understood,
              and agreed to be bound by these Terms.{" "}
              <strong>
                IF YOU DO NOT AGREE WITH ALL OF THESE TERMS, THEN YOU ARE
                EXPRESSLY PROHIBITED FROM USING THE SITE AND MUST DISCONTINUE
                USE IMMEDIATELY.
              </strong>
            </p>
            <p
              className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px] mt-5`}
            >
              Supplemental terms and conditions or documents may be posted on
              the Site from time to time and are incorporated into these Terms.
              We reserve the right to make changes or modifications to these
              Terms at any time and for any reason at our sole discretion.
              Updates will be indicated by the ‘Last Updated’ date, and your
              continued use of the Site constitutes acceptance of the revised
              Terms.
            </p>
          </section>

          <section className="mt-5">
            <h2
              className={`${PlusJakartaSans.className} text-2xl text-fontColor2 font-medium`}
            >
              Pre-Launch Phase and Beta Testing Notice
            </h2>
            <p
              className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px] mt-5`}
            >
              BidSmart™ is currently operating in “Pre-Launch Phase” and is
              considered to be in open beta testing. Users acknowledge and agree
              to the following:
            </p>
            <ul className="list-decimal mt-5 ml-8">
              <li
                className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
              >
                The platform is still under development and features may be
                added, modified, or removed without prior notice.
              </li>
              <li
                className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
              >
                You may experience technical issues, service interruptions, or
                performance limitations during this beta testing period.
              </li>
              <li
                className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
              >
                Your feedback may be requested to improve the platform’s
                functionality and user experience.
              </li>
              <li
                className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
              >
                The final version will be rolled out in Phase II, which will
                include advanced features, final branding, and additional ways
                to earn rewards and incentives.
              </li>
              <li
                className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
              >
                By participating in this Pre-Launch Phase, you agree to assist
                in the testing process and understand the evolving nature of the
                platform.
              </li>
            </ul>
          </section>

          <section className="mt-5">
            <h2
              className={`${PlusJakartaSans.className} text-2xl text-fontColor2 font-medium`}
            >
              Builder and Participant Responsibilities
            </h2>
            <h3
              className={`${PlusJakartaSans.className} text-2xl text-fontColor2 font-medium mt-5`}
            >
              Definitions
            </h3>

            <ul className="list-disc mt-5 ml-8">
              <li
                className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
              >
                <strong>Builder:</strong> A user who registers with the
                responsibility to refer other users and has the option to
                purchase bid packages and upgrade to different Builder levels.
              </li>
              <li
                className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
              >
                <strong>Participant:</strong> A user who registers to
                participate in bidding activities without referral requirements.
              </li>
            </ul>

            <div className="mt-5">
              <h3
                className={`${PlusJakartaSans.className} text-2xl text-fontColor2 font-medium`}
              >
                Builder Responsibilities
              </h3>

              <ol className="list-decimal mt-5 ml-8">
                <li
                  className={`${PlusJakartaSans.className} text-2xl text-fontColor2 font-medium`}
                >
                  Referral Requirements:
                  <ul className="list-disc mt-5 ml-8">
                    <li
                      className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
                    >
                      Builders must refer a minimum of 3 users within 90 days of
                      account creation to maintain their active status.
                    </li>
                    <li
                      className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
                    >
                      Failure to meet this requirement may result in account
                      restrictions or termination.
                    </li>
                  </ul>
                </li>
                <li
                  className={`${PlusJakartaSans.className} text-2xl text-fontColor2 font-medium mt-5`}
                >
                  Builder Levels and Requirements:
                  <ol className="list-decimal mt-5 ml-8">
                    <li
                      className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px] mt-5`}
                    >
                      <strong>Level 1 Builder:</strong>
                      <ul className="list-disc mt-5 ml-8">
                        <li
                          className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
                        >
                          Must purchase or upgrade to a $10,000 bid package
                        </li>
                        <li
                          className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
                        >
                          Must have referred at least 3 users
                        </li>
                        <li
                          className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
                        >
                          Has 30 days from sign-up to complete these
                          requirements
                        </li>
                      </ul>
                    </li>
                    <li
                      className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px] mt-5`}
                    >
                      <strong>Level 2 Builder:</strong>
                      <ul className="list-disc mt-5 ml-8">
                        <li
                          className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
                        >
                          Must have completed Level 1 requirements
                        </li>
                        <li
                          className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
                        >
                          Must refer an additional 3 users (total of 6
                          referrals)
                        </li>
                        <li
                          className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
                        >
                          Can purchase another $10,000 bid package (total of
                          $20,000)
                        </li>
                        <li
                          className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
                        >
                          Cannot upgrade to this level until at least the 31st
                          day after initial sign-up
                        </li>
                      </ul>
                    </li>
                    <li
                      className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px] mt-5`}
                    >
                      <strong>Level 3 Builder:</strong>
                      <ul className="list-disc mt-5 ml-8">
                        <li
                          className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
                        >
                          Must have completed Level 1 and Level 2 requirements
                        </li>
                        <li
                          className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
                        >
                          Must refer an additional 3 users (total of 9
                          referrals)
                        </li>
                        <li
                          className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
                        >
                          Must wait 60 days prior to purchasing an additional
                          $10,000 bid package
                        </li>
                        <li
                          className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
                        >
                          Maximum allowed bid package purchase total is $30,000
                        </li>
                      </ul>
                    </li>
                  </ol>
                </li>
              </ol>
            </div>

            <div className="mt-5">
              <h3
                className={`${PlusJakartaSans.className} text-2xl text-fontColor2 font-medium`}
              >
                Participant Responsibilities
              </h3>
            </div>
            <ul className="list-decimal mt-5 ml-8">
              <li
                className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
              >
                Participants have no referral user requirements.
              </li>
              <li
                className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
              >
                Participants may only upgrade their accounts using performance
                rewards.
              </li>
            </ul>

            <div className="mt-5">
              <h3
                className={`${PlusJakartaSans.className} text-2xl text-fontColor2 font-medium`}
              >
                General User Responsibilities
              </h3>
              <ul className="list-decimal mt-5 ml-8">
                <li
                  className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
                >
                  Users are responsible for maintaining the accuracy of their
                  account information.
                </li>
                <li
                  className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
                >
                  Users must comply with all bidding procedures and timelines as
                  specified.
                </li>
                <li
                  className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
                >
                  Users agree to abide by all platform rules and regulations.
                </li>
              </ul>
            </div>
          </section>

          <section className="mt-5">
            <h2
              className={`${PlusJakartaSans.className} text-2xl text-fontColor2 font-medium`}
            >
              No Guarantees
            </h2>
            <p
              className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
            >
              BidSmart™ provides no guarantees regarding:
            </p>
            <ul className="list-decimal mt-5 ml-8">
              <li
                className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
              >
                Investment returns or profits from participating in bidding
                activities
              </li>
              <li
                className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
              >
                Availability of bid packages or opportunities
              </li>
              <li
                className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
              >
                Continuous or uninterrupted access to the platform
              </li>
              <li
                className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
              >
                Success or outcomes of referral activities
              </li>
              <li
                className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
              >
                Performance rewards or commission values
              </li>
            </ul>
            <p
              className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px] mt-5`}
            >
              All users acknowledge and accept that participation in BidSmart™
              activities carries inherent risks, and no specific outcomes can be
              guaranteed.
            </p>
          </section>

          <section className="mt-5">
            <h2
              className={`${PlusJakartaSans.className} text-2xl text-fontColor2 font-medium`}
            >
              Membership Fees and Payments
            </h2>
            <h3
              className={`${PlusJakartaSans.className} text-2xl text-fontColor2 font-medium`}
            >
              Monthly Fees
            </h3>

            <ul className="list-decimal ml-8">
              <li
                className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px] mt-5`}
              >
                After the first 30 days, all users are required to pay a monthly
                membership fee:
                <ul className="list-disc mt-5 ml-8">
                  <li
                    className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
                  >
                    Builders: $25 per month (after the first 30 days)
                  </li>
                  <li
                    className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
                  >
                    Participants: $35 per month (after the first 30 days)
                  </li>
                </ul>
              </li>

              <li
                className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px] mt-5`}
              >
                Progressive Fee Structure Based on Account Value
                <ul className="list-disc mt-5 ml-8">
                  <li
                    className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
                  >
                    Additional monthly fees apply when accounts reach certain
                    thresholds, increasing by the same amount as the base fee
                    for each tier:
                  </li>
                </ul>
              </li>

              <li
                className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px] mt-5`}
              >
                <b>For Builders (starting at $25 base fee):</b>

                <ul className="list-disc mt-5 ml-8">
                  <li
                    className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px] `}
                  >
                    Up to $2,500: $25 monthly fee
                  </li>
                  <li
                    className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
                  >
                    $2,501 to $5,000: $50 monthly fee ($25 + $25)
                  </li>
                  <li
                    className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
                  >
                    $5,001 to $7,500: $75 monthly fee ($25 + $25 + $25)
                  </li>
                  <li
                    className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
                  >
                    $7,501 to $10,000: $100 monthly fee ($25 + $25 + $25 + $25)
                  </li>
                </ul>
              </li>

              <li
                className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px] mt-5`}
              >
                <b>For Participants (starting at $35 base fee):</b>

                <ul className="list-disc mt-5 ml-8">
                  <li
                    className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
                  >
                    Up to $2,500: $35 monthly fee
                  </li>
                  <li
                    className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
                  >
                    $2,501 to $5,000: $70 monthly fee ($35 + $35)
                  </li>
                  <li
                    className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
                  >
                    $5,001 to $7,500: $105 monthly fee ($35 + $35 + $35)
                  </li>
                  <li
                    className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
                  >
                    $7,501 to $10,000: $140 monthly fee ($35 + $35 + $35 + $35)
                  </li>
                </ul>
              </li>

              <li
                className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px] mt-5`}
              >
                <b>Example:</b> A Builder with an active bid package of $10,000
                will pay a monthly fee of $100.
              </li>

              <li
                className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px] mt-5`}
              >
                <b>Payment Options:</b> Monthly fees can be paid from any
                available wallet, including:
                <ul className="list-disc mt-5 ml-8">
                  <li
                    className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
                  >
                    Performance bonus wallet
                  </li>

                  <li
                    className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
                  >
                    Commissions wallet
                  </li>
                  <li
                    className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
                  >
                    Direct wallet
                  </li>
                </ul>
              </li>

              <li
                className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px] mt-5`}
              >
                Non-Payment Consequences:
                <ul className="list-disc mt-5 ml-8">
                  <li
                    className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
                  >
                    If the fee is not paid, you cannot access the platform to
                    bid or withdraw funds
                  </li>

                  <li
                    className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
                  >
                    If fees remain unpaid for 60 days, you forfeit your account
                    entirely
                  </li>
                </ul>
              </li>
            </ul>
          </section>

          <section className="mt-5">
            <h2
              className={`${PlusJakartaSans.className} text-2xl text-fontColor2 font-medium`}
            >
              Bidding and Performance Process
            </h2>

            <ul className="list-decimal ml-8">
              <li
                className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px] mt-5`}
              >
                <b>Daily Bidding Requirements:</b>
                <ul className="list-disc mt-5 ml-8">
                  <li
                    className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
                  >
                    Users must complete required bidding activities within a
                    24-hour window
                  </li>
                  <li
                    className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
                  >
                    Successful completion of bidding activities within this
                    timeframe earns a 1.25% performance reward based on the
                    active bid package value
                  </li>
                </ul>
              </li>

              <li
                className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px] mt-5`}
              >
                <b>Activation and Acceptance:</b>
                <ul className="list-disc mt-5 ml-8">
                  <li
                    className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
                  >
                    Users have 24 hours to complete activation and accept earned
                    performance rewards
                  </li>
                  <li
                    className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
                  >
                    Failure to do so within the specified timeframe will result
                    in forfeiture of the performance rewards
                  </li>
                </ul>
              </li>

              <li
                className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px] mt-5`}
              >
                <b>Bid Package Expiration:</b>

                <ul className="list-disc mt-5 ml-8">
                  <li
                    className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
                  >
                    All bid packages expire after 90 days
                  </li>
                  <li
                    className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
                  >
                    No exceptions or extensions will be granted for expired bid
                    packages
                  </li>
                </ul>
              </li>
            </ul>
          </section>

          <section className="mt-5">
            <h2
              className={`${PlusJakartaSans.className} text-2xl text-fontColor2 font-medium`}
            >
              UPGRADES AND PURCHASES
            </h2>

            <ul className="list-decimal mt-5 ml-8">
              <li
                className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px] mt-5`}
              >
                <b>For Participants:</b>
                <ul className="list-disc mt-5 ml-8">
                  <li
                    className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
                  >
                    Participants may only upgrade their accounts using
                    performance rewards
                  </li>
                </ul>
              </li>

              <li
                className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px] mt-5`}
              >
                <b>For Builders:</b>
                <ul className="list-disc mt-5 ml-8">
                  <li
                    className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
                  >
                    Builders may use any available wallet to purchase upgrades
                    up to $10,000
                  </li>
                  <li
                    className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
                  >
                    Any purchases beyond $10,000 must be made using daily
                    performance rewards
                  </li>
                </ul>
              </li>
            </ul>
          </section>

          <section className="mt-5">
            <h2
              className={`${PlusJakartaSans.className} text-2xl text-fontColor2 font-medium`}
            >
              COMMISSION STRUCTURE
            </h2>

            <ul className="list-decimal mt-5 ml-8">
              <li
                className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
              >
                <b>Referral Commissions:</b>
                <ul className="list-disc mt-5 ml-8">
                  <li
                    className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
                  >
                    10% commission on the bid package purchase of your 1st
                    direct referral
                  </li>
                  <li
                    className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
                  >
                    5% commission on the bid package purchase of your 2nd direct
                    referral
                  </li>
                </ul>
              </li>
            </ul>
          </section>

          <section className="mt-5">
            <h2
              className={`${PlusJakartaSans.className} text-2xl text-fontColor2 font-medium`}
            >
              ARTIFICIAL INTELLIGENCE USAGE
            </h2>

            <ul className="list-decimal ml-8">
              <li
                className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px] mt-5`}
              >
                <b>Fraud Detection and Prevention:</b>
                <ul className="list-disc mt-5 ml-8">
                  <li
                    className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
                  >
                    BidSmart™ employs artificial intelligence technologies to
                    identify fraud and patterns of fraudulent activity on the
                    platform.
                  </li>
                  <li
                    className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
                  >
                    These AI systems monitor user behavior, transaction
                    patterns, and account activities to detect potential fraud.
                  </li>
                  <li
                    className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
                  >
                    The AI systems may flag accounts for manual review based on
                    detected anomalies.
                  </li>
                </ul>
              </li>

              <li
                className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px] mt-5`}
              >
                <b>Platform Enhancement:</b>
                <ul className="list-disc mt-5 ml-8">
                  <li
                    className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
                  >
                    AI technologies will be used to enhance customer experience,
                    onboarding processes, off-ramp solutions, and customer
                    support.
                  </li>
                  <li
                    className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
                  >
                    Automated systems may be used to respond to common inquiries
                    and assist users with platform navigation.
                  </li>
                </ul>
              </li>

              <li
                className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px] mt-5`}
              >
                <b>Data Collection and Processing:</b>
                <ul className="list-disc mt-5 ml-8">
                  <li
                    className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px] mt-5`}
                  >
                    By using the platform, you consent to the collection,
                    processing, and analysis of your usage data by our AI
                    systems for the purposes of fraud detection, service
                    improvement, and platform security.
                  </li>
                  <li
                    className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
                  >
                    Personal data processing will be conducted in accordance
                    with our Privacy Policy.
                  </li>
                </ul>
              </li>

              <li
                className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px] mt-5`}
              >
                <b>Legal Protections and Limitations:</b>
                <ul className="list-disc mt-5 ml-8">
                  <li
                    className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
                  >
                    AI-based decisions that significantly affect your account
                    may be subject to manual review upon request.
                  </li>
                  <li
                    className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
                  >
                    While our AI systems are designed to be accurate, you
                    acknowledge that automated systems may occasionally produce
                    errors.
                  </li>
                  <li
                    className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
                  >
                    BidSmart™ is not liable for any damages resulting from AI
                    system errors or false positives in fraud detection.
                  </li>
                  <li
                    className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
                  >
                    You agree not to attempt to manipulate, deceive, or exploit
                    the AI systems used on the platform.
                  </li>
                </ul>
              </li>
            </ul>
          </section>

          <section className="mt-5">
            <h2
              className={`${PlusJakartaSans.className} text-2xl text-fontColor2 font-medium`}
            >
              ACCOUNT MANAGEMENT AND SECURITY
            </h2>

            <ul className="list-decimal ml-8">
              <li
                className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px] mt-5`}
              >
                <b>Fraudulent Activities:</b>
                <ul className="list-disc mt-5 ml-8">
                  <li
                    className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
                  >
                    We reserve the right to block any account from bidding if it
                    is found to be engaged in fraudulent activities
                  </li>
                  <li
                    className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
                  >
                    Determination of fraudulent activity is at the sole
                    discretion of BidSmart™
                  </li>
                </ul>
              </li>

              <li
                className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px] mt-5`}
              >
                <b>Account Termination:</b>
                <ul className="list-disc mt-5 ml-8">
                  <li
                    className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
                  >
                    BidSmart™ reserves the right to terminate accounts for
                    violation of these Terms
                  </li>
                  <li
                    className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
                  >
                    Accounts may be terminated for non-payment of fees, failure
                    to meet referral requirements, or other violations
                  </li>
                </ul>
              </li>
            </ul>
          </section>

          <section className="mt-5">
            <h2
              className={`${PlusJakartaSans.className} text-2xl text-fontColor2 font-medium`}
            >
              INTELLECTUAL PROPERTY RIGHTS
            </h2>
            <p
              className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px] mt-5`}
            >
              Unless otherwise indicated, the Site is our proprietary property
              and all source code, databases, functionality, software, website
              designs, audio, video, text, photographs, and graphics
              (&apos;Content&apos;), along with the trademarks, service marks,
              and logos (&apos;Marks&apos;), are owned or controlled by us and
              are protected by intellectual property laws.
            </p>
            <p
              className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px] mt-5`}
            >
              You are granted a limited license to access and use the Site for
              personal, non-commercial purposes. No part of the Site, Content,
              or Marks may be copied, reproduced, republished, uploaded, posted,
              encoded, translated, transmitted, distributed, sold, licensed, or
              otherwise exploited for any commercial purpose without prior
              written permission.
            </p>
          </section>

          <section className="mt-5">
            <h2
              className={`${PlusJakartaSans.className} text-2xl text-fontColor2 font-medium`}
            >
              USER REPRESENTATIONS
            </h2>

            <p
              className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px] mt-5`}
            >
              By using the Site, you represent and warrant that:
            </p>

            <ul className="list-decimal mt-5 ml-8">
              <li
                className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
              >
                All registration information you submit is true, accurate,
                current, and complete
              </li>
              <li
                className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
              >
                You will maintain the accuracy of this information and promptly
                update it as needed
              </li>
              <li
                className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
              >
                You are not a minor in your jurisdiction
              </li>
              <li
                className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
              >
                You will not access the Site through automated or non-human
                means, such as bots or scripts
              </li>
              <li
                className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
              >
                Your use of the Site complies with applicable laws and
                regulations
              </li>
            </ul>
          </section>

          <section className="mt-5">
            <h2
              className={`${PlusJakartaSans.className} text-2xl text-fontColor2 font-medium`}
            >
              USER REGISTRATION
            </h2>
            <p
              className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px] mt-5`}
            >
              You may be required to create an account (&apos;Account&apos;) to
              access certain features. You agree to keep your password
              confidential and accept responsibility for all activities that
              occur under your Account. We reserve the right to remove, reclaim,
              or change a username if we determine it to be inappropriate or
              offensive.
            </p>
          </section>

          <section className="mt-5">
            <h2
              className={`${PlusJakartaSans.className} text-2xl text-fontColor2 font-medium`}
            >
              PROHIBITED ACTIVITIES
            </h2>
            <p
              className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px] mt-5`}
            >
              You may not access or use the Site for any purpose other than that
              for which we make the Site available. Prohibited activities
              include but are not limited to:
            </p>

            <ul className="list-disc mt-5 ml-8">
              <li
                className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
              >
                Engaging in unauthorized data collection or scraping
              </li>

              <li
                className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
              >
                Circumventing, disabling, or interfering with security features
              </li>
              <li
                className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
              >
                Uploading or transmitting viruses, malware, or harmful scripts
              </li>
              <li
                className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
              >
                Harassing or threatening other users
              </li>
              <li
                className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
              >
                Using automated systems, bots, or scripts to interact with the
                Site
              </li>
              <li
                className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px]`}
              >
                Impersonating others or using another user&apos;s Account
              </li>
            </ul>
          </section>

          <section className="mt-5">
            <h2
              className={`${PlusJakartaSans.className} text-2xl text-fontColor2 font-medium`}
            >
              Privacy Policy
            </h2>
            <p
              className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px] mt-5`}
            >
              We care about data privacy and security. By using the Site, you
              agree to our Privacy Policy, which is incorporated into these
              Terms. Please review our Privacy Policy to understand how we
              collect, use, and share your information.
            </p>
          </section>

          <section className="mt-5">
            <h2
              className={`${PlusJakartaSans.className} text-2xl text-fontColor2 font-medium`}
            >
              Site Management
            </h2>
            <p
              className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px] mt-5`}
            >
              We reserve the right to monitor the Site for violations, take
              appropriate legal action, and restrict or terminate access for any
              reason, including breaches of these Terms.
            </p>
          </section>

          <section className="mt-5">
            <h2
              className={`${PlusJakartaSans.className} text-2xl text-fontColor2 font-medium`}
            >
              Term and Termination
            </h2>
            <p
              className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px] mt-5`}
            >
              These Terms remain in effect while you use the Site. We reserve
              the right to suspend or terminate access at our sole discretion
              without notice, especially for violations of these Terms.
            </p>
          </section>

          <section className="mt-5">
            <h2
              className={`${PlusJakartaSans.className} text-2xl text-fontColor2 font-medium`}
            >
              Modifications and Interruptions
            </h2>
            <p
              className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px] mt-5`}
            >
              We reserve the right to change, modify, or remove Site content at
              any time. We are not liable for interruptions, modifications, or
              discontinuations of the Site.
            </p>
          </section>

          <section className="mt-5">
            <h2
              className={`${PlusJakartaSans.className} text-2xl text-fontColor2 font-medium`}
            >
              Governing Law
            </h2>
            <p
              className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px] mt-5`}
            >
              These Terms are governed by and construed under the laws of the
              jurisdiction where BidSmart™ is registered. Any disputes shall be
              resolved through arbitration in accordance with the rules of that
              jurisdiction.
            </p>
          </section>

          <section className="mt-5">
            <h2
              className={`${PlusJakartaSans.className} text-2xl text-fontColor2 font-medium`}
            >
              Dispute Resolution
            </h2>
            <p
              className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px] mt-5`}
            >
              Disputes shall first be attempted to resolve through informal
              negotiations. If unresolved, disputes will be subject to
              non-binding arbitration as outlined in these Terms.
            </p>
          </section>

          <section className="mt-5">
            <h2
              className={`${PlusJakartaSans.className} text-2xl text-fontColor2 font-medium`}
            >
              Disclaimer
            </h2>
            <p
              className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px] mt-5`}
            >
              The Site is provided ‘as is’ and ‘as available.’ We disclaim all
              warranties, express or implied, including merchantability and
              fitness for a particular purpose. You use the Site at your own
              risk.
            </p>
          </section>

          <section className="mt-5">
            <h2
              className={`${PlusJakartaSans.className} text-2xl text-fontColor2 font-medium`}
            >
              Limitations of Liability
            </h2>
            <p
              className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px] mt-5`}
            >
              We are not liable for any damages resulting from use of the Site,
              including data loss, service interruptions, or security breaches.
            </p>
          </section>

          <section className="mt-5">
            <h2
              className={`${PlusJakartaSans.className} text-2xl text-fontColor2 font-medium`}
            >
              User Data
            </h2>
            <p
              className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px] mt-5`}
            >
              You are solely responsible for maintaining and backing up any data
              related to your use of the Site. We are not responsible for data
              loss or corruption.
            </p>
          </section>

          <section className="mt-5">
            <h2
              className={`${PlusJakartaSans.className} text-2xl text-fontColor2 font-medium`}
            >
              Electronic Communications, Transactions, and Signatures
            </h2>
            <p
              className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px] mt-5`}
            >
              By using the Site, you consent to receive electronic
              communications and agree to the use of electronic signatures,
              contracts, and transactions.
            </p>
          </section>

          <section className="mt-5">
            <h2
              className={`${PlusJakartaSans.className} text-2xl text-fontColor2 font-medium`}
            >
              Changes to Terms
            </h2>
            <p
              className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px] mt-5`}
            >
              We reserve the right to modify or update these Terms at any time
              and for any reason at our sole discretion. It is your
              responsibility to review these Terms periodically. Your continued
              use of the Site after any modifications indicates your acceptance
              of the updated Terms.
            </p>
          </section>

          <section className="mt-5">
            <h2
              className={`${PlusJakartaSans.className} text-2xl text-fontColor2 font-medium`}
            >
              Miscellaneous
            </h2>
            <p
              className={`${PlusJakartaSans.className} text-base text-fontColor2 font-normal leading-[28px] mt-5`}
            >
              These Terms constitute the entire agreement between you and
              BidSmart™. For inquiries, please contact us at{" "}
              <a href="mailto:support@bidsmart.live">support@bidsmart.live</a>.
            </p>
          </section>
        </div>
      </div>

      <div className="w-[458px] mt-4 mx-auto flex items-center justify-between max-[700px]:flex-col max-[700px]:gap-3 max-[700px]:w-full">
        <div className="w-[212px] h-[30px]">
          <PrimaryBtnGreen btnText="CANCEL" className="text-fontColor9" onClick={() => handleRejectTerms()} isTncBtn={true} />
        </div>
        <div className="w-[212px] h-[30px]">
          <PrimaryBtnGreen
            btnText="ACCEPT"
            onClick={() => handleAcceptTerms()}
            isDisabled={!isScrolledToBottom}
            active={true}
            isTncBtn={true}
          />
        </div>
      </div>
    </Popup>

  );
};
