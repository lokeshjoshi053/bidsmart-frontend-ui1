"use client";

import { useSelector } from "react-redux";
import { usePrivy } from "@privy-io/react-auth";
import { useQuery } from "@tanstack/react-query";
import { NotFound } from "@/components/notFound";
import { SourceSans3 } from "@/fonts";
import { RootState } from "@/redux/store";
import { getNotifications } from "@/services/userService";

import { NotificationItem } from "../../_components/notificationItem";
import { PageLoading } from "@/components/loaders/btnLoader";

const Page = () => {
  const { accessToken } = useSelector((state: RootState) => state.user);

  const { user } = usePrivy();

  const { data: notifications, isFetching } = useQuery({
    queryFn: async () => await getNotifications(),
    queryKey: ["notifications", user?.wallet?.address], //Array according to Documentation
    enabled: Boolean(user?.wallet?.address) && Boolean(accessToken),
    initialData: [],
  });

  const renderNotifications = () => {
    if (isFetching) {
      return <PageLoading />;
    }

    if (notifications.length) {
      return notifications.map((v) => <NotificationItem key={v.id} {...v} />);
    }

    return <NotFound text="No notifications" />;
  };

  return (
    <div className="px-12 pt-12 pb-[72px] rounded-[10px] max-[700px]:p-3">
      <h1
        className={`${SourceSans3.className} text-[36px] text-white font-bold`}
      >
        Notifications
      </h1>

      <div className="mt-5 flex flex-col gap-5">{renderNotifications()}</div>
    </div>
  );
};

export default Page;
