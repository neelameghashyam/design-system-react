import { Button, Form, FormField, PageLayout, Select, Switch, Tabs, useToast } from '@neelameghashyam/ui-kit-react';

export function SettingsExample() {
  const toast = useToast();
  const profile = (
    <Form
      validate={(values) => ({ name: String(values.name ?? '').trim() ? undefined : 'Enter your name.' })}
      onSubmit={() => {
        toast.add({ title: 'Profile saved', variant: 'success' });
      }}
    >
      {({ submitting }) => (
        <>
          <FormField label="Name" name="name" defaultValue="Ada Lovelace" required />
          <FormField label="Email" name="email" type="email" defaultValue="ada@example.com" hint="We never share it." />
          <FormField label="Language" name="language">
            <Select
              defaultValue="en"
              items={[
                { value: 'en', label: 'English' },
                { value: 'de', label: 'Deutsch' },
                { value: 'hi', label: 'हिन्दी' },
              ]}
            />
          </FormField>
          <Button type="submit" loading={submitting}>
            Save
          </Button>
        </>
      )}
    </Form>
  );
  const notifications = (
    <div className="playground-stack">
      <Switch label="Email me about mentions" defaultChecked />
      <Switch label="Weekly summary" description="Every Monday morning." />
    </div>
  );
  return (
    <PageLayout title="Settings" narrow breadcrumb={[{ label: 'Home', href: '#/' }, { label: 'Settings' }]}>
      <Tabs
        items={[
          { value: 'profile', label: 'Profile', content: profile },
          { value: 'notifications', label: 'Notifications', content: notifications },
        ]}
      />
    </PageLayout>
  );
}
