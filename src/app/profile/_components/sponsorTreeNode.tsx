"use client";

import { SponsoredUser } from "./sponsoredUser";
import { SponsorItem } from "./sponsorItem";

interface SponsorTreeNodeProps {
  address: string;
  level: string;
  referredUsers?: any[];
}

export const SponsorTreeNode = ({
  address,
  level,
  referredUsers = [],
}: SponsorTreeNodeProps) => {
  return (
    <div className="relative pl-6 mb-4">
      {/* Vertical connector for this level */}
      <div className="absolute left-0 top-0 h-full border-l border-gray-500"></div>

      {/* Node with horizontal connector */}
      <div className="relative flex items-center gap-2 before:content-[''] before:absolute before:left-[-24px] before:top-[16px] before:w-6 before:border-t before:border-gray-500">
        <SponsoredUser address={address} level={level} />
      </div>

      {/* Child Nodes (Second Level) */}
      {referredUsers?.length > 0 && (
        <div className="ml-6 border-l border-gray-500 pl-4">
          {referredUsers.map((child, index) => (
            <div key={child.id} className="relative mt-3">
              {/* horizontal line for second level */}
              <div className="absolute left-[-16px] top-[16px] w-6 border-t border-gray-500"></div>

              <SponsoredUser address={child.id} level="(Second Level)" />

              {/* third level children */}
              <SponsorItem address={child.id} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
