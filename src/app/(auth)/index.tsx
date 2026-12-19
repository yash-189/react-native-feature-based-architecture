import { Redirect } from 'expo-router';

// Every Stack.Protected group needs an index, or "/" is unmatched while
// signed out.
export default function AuthIndex() {
  return <Redirect href="/sign-in" />;
}
