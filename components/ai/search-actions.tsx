"use client";

import { ExternalLink, Search, ShoppingBag } from "lucide-react";
import { buildGoogleSearchUrl, buildGoogleShoppingUrl } from "@/lib/google-search";
import { Button } from "@/components/ui/button";

type SearchActionsProps = {
  query: string;
};

export function SearchActions({ query }: SearchActionsProps) {
  const open = (url: string) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <Button onClick={() => open(buildGoogleSearchUrl(query))}>
        <Search className="h-4 w-4" />
        Google'da qidirish
        <ExternalLink className="h-4 w-4" />
      </Button>
      <Button variant="outline" onClick={() => open(buildGoogleShoppingUrl(query))}>
        <ShoppingBag className="h-4 w-4" />
        Google Shopping
      </Button>
    </div>
  );
}
