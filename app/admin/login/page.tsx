import AccountForm from '@/components/AccountForm';
import { destinationFor, type AuthPageProps } from '@/lib/destination';

export default async function Page({ searchParams }: AuthPageProps) {
  return <AccountForm mode="admin" destination={await destinationFor(searchParams, true)} />;
}
