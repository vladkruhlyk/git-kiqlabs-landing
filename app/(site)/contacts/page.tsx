import { ContactsPage, contactsMetadata } from "@/components/site/pages/contacts";

export const metadata = contactsMetadata("ru");

export default function Page() {
  return <ContactsPage lang="ru" />;
}
