import { ContactsPage, contactsMetadata } from "@/components/site/pages/contacts";

export const metadata = contactsMetadata("en");

export default function Page() {
  return <ContactsPage lang="en" />;
}
