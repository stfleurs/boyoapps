import { AppDetailPage, appDetailMetadata } from "@/components/AppDetailPage";

type Props = { params: Promise<{ locale: string }> };

export function generateMetadata(props: Props) {
  return appDetailMetadata("powerwave", props);
}

export default function Page(props: Props) {
  return <AppDetailPage slug="powerwave" {...props} />;
}
