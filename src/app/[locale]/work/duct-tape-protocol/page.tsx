import { AppDetailPage, appDetailMetadata } from "@/components/AppDetailPage";

type Props = { params: Promise<{ locale: string }> };

export function generateMetadata(props: Props) {
  return appDetailMetadata("duct-tape-protocol", props);
}

export default function Page(props: Props) {
  return <AppDetailPage slug="duct-tape-protocol" {...props} />;
}
