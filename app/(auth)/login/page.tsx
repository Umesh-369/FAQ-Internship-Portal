import AccountForm from '@/components/AccountForm';
import { destinationFor, type AuthPageProps } from '@/lib/destination';

export default async function Page({ searchParams }: AuthPageProps) {
  return <AccountForm mode="login" destination={await destinationFor(searchParams)} />;
}
