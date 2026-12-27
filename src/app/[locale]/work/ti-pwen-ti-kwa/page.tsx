import { AppDetailPage, appDetailMetadata } from "@/components/AppDetailPage";

type Props = { params: Promise<{ locale: string }> };

export function generateMetadata(props: Props) {
  return appDetailMetadata("ti-pwen-ti-kwa", props);
}

export default function Page(props: Props) {
  return <AppDetailPage slug="ti-pwen-ti-kwa" {...props} />;
}
