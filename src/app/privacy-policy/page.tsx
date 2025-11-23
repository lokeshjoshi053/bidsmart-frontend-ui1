import WriteupBg from "@/components/writeupbg/writeupbg";
import { PlusJakartaSans } from "@/fonts";
import Image from "next/image";

const Page = () => {
  return (
    <WriteupBg>
      <div className="w-[1312px] max-w-[95%] mx-auto">
        <h1
          className={`${PlusJakartaSans.className} text-5xl text-fontColor1 font-semibold max-[1000px]:text-xl`}
        >
          PRIVACY POLICY
        </h1>

        <h3
          className={`${PlusJakartaSans.className} text-lg text-fontColor1 font-medium mt-2`}
        >
          Last Updated : January 10, 2025
        </h3>

        <div className="w-full mt-5 px-12 py-[59px] rounded-xl bg-bgColor14/15 max-[600px]:p-4">
          <div>
            <h1
              className={`${PlusJakartaSans.className} text-2xl text-fontColor1 font-medium`}
            >
              Privacy Statement
            </h1>

            <div className="mt-5">
              <p
                className={`${PlusJakartaSans.className} text-base text-fontColor1 font-normal leading-[28px]`}
              >
                At BidSmart™, we respect the privacy needs of our valued
                customers and members. This Privacy Policy outlines what
                specific information is gathered on the BidSmart™ site and how
                that information is used.
                <br />
                <br />
                Maintaining the privacy of your information is of paramount
                importance to us as it helps foster confidence, goodwill, and
                stronger relationships with you, our customers. If, at any time,
                you have questions or concerns about our privacy practices,
                please feel free to contact us.
              </p>
            </div>
          </div>

          <div className="mt-5">
            <h1
              className={`${PlusJakartaSans.className} text-2xl text-fontColor1 font-medium`}
            >
              Information Collection and Use
            </h1>

            <div className="mt-5">
              <p
                className={`${PlusJakartaSans.className} text-base text-fontColor1 font-normal leading-[28px]`}
              >
                BidSmart™ explicitly asks when we need information that
                personally identifies you (“Personal Information”). Your
                personal information is used to create your personal access to
                products on the site and to contact you in the course of using
                the products. <br />
                <br />
                Financial information that is collected is used to verify
                identity and to bill either you or your company for products and
                services, as applicable. Demographic and profile data collected
                by BidSmart™ may be used to tailor the Website or any requested
                email communications and to display information that is more
                relevant to you.
                <br />
                <br />
                BidSmart™ also compiles demographic and product use information,
                but in the aggregate only, and may make that aggregate
                information publicly available. Under no circumstances will
                BidSmart™ make any personal information about an individual user
                available to anyone.
              </p>
            </div>
          </div>

          <div className="mt-5">
            <h1
              className={`${PlusJakartaSans.className} text-2xl text-fontColor1 font-medium`}
            >
              Contact Lists, Campaign Content, and Reports
            </h1>

            <div className="mt-5">
              <p
                className={`${PlusJakartaSans.className} text-base text-fontColor1 font-normal leading-[28px]`}
              >
                BidSmart™ ensures that all contact lists, email content, and
                reports remain private and confidential. BidSmart™ may scan the
                content of your campaigns to ensure it complies with our Terms
                of Use—to protect against defamatory, inaccurate, abusive,
                obscene, profane, or threatening material that is racially or
                ethnically offensive. <br />
                <br />
                BidSmart™ will not sell, rent, loan, or invite external access
                to a customer&apos;s contact lists. Nor will BidSmart™ use
                customer&apos;s contact lists for any purpose.
              </p>
            </div>
          </div>

          <div className="mt-5">
            <h1
              className={`${PlusJakartaSans.className} text-2xl text-fontColor1 font-medium`}
            >
              Communications from the Site
            </h1>

            <div className="mt-5">
              <p
                className={`${PlusJakartaSans.className} text-base text-fontColor1 font-normal leading-[28px]`}
              >
                Special Offers and Updates: <br />
                We send all new users a welcoming email to verify their password
                and username. Established users will occasionally receive
                information on products, services, special deals, and a
                newsletter.
                <br />
                <br />
                Newsletter:
                <br />
                If a user wishes to subscribe to our newsletter, we ask for
                contact information such as name and email address. Out of
                respect for our user&apos;s privacy, we provide a way to opt out
                of these communications.
                <br />
                <br />
                Service Announcements:
                <br />
                On rare occasions, it is necessary to send out a strictly
                service-related announcement. Generally, users may not opt out
                of these communications, though they can deactivate their
                account.
              </p>
            </div>
          </div>

          <div className="mt-5">
            <h1
              className={`${PlusJakartaSans.className} text-2xl text-fontColor1 font-medium`}
            >
              Sharing
            </h1>

            <div className="mt-5">
              <p
                className={`${PlusJakartaSans.className} text-base text-fontColor1 font-normal leading-[28px]`}
              >
                Legal Disclaimer:
                <br />
                Though we make every effort to preserve user privacy, we may
                need to disclose personal information when required by law.
                <br />
                <br />
                Aggregate Information (non-personally identifiable):
                <br />
                We may share aggregated demographic information with our
                partners and advertisers. This is not linked to any personally
                identifiable information.
                <br />
                <br />
                Business Transitions:
                <br />
                In the event BidSmart™ goes through a business transition, such
                as a merger or acquisition, user&apos;s personal information
                will be part of the assets transferred.
              </p>
            </div>
          </div>

          <div className="mt-5">
            <h1
              className={`${PlusJakartaSans.className} text-2xl text-fontColor1 font-medium`}
            >
              Choice/Opt-out
            </h1>

            <div className="mt-5">
              <p
                className={`${PlusJakartaSans.className} text-base text-fontColor1 font-normal leading-[28px]`}
              >
                Our users are given the opportunity to opt out of having their
                information used for purposes not directly related to our site
                at the point where we ask for information.
                <br />
                <br />
                Users who no longer wish to receive our newsletter and
                promotional communications may opt out by:
                <br />
                - Clicking the unsubscribe link in the email.
                <br />- Updating preferences in their online account settings.
              </p>
            </div>
          </div>
        </div>
      </div>
    </WriteupBg>
  );
};

export default Page;
