import * as React from "react";

import { InfoIcon, TrashIcon } from "lucide-react";

import { ConfirmPreset } from "../macro/confirm-preset";
import { InputPreset } from "../macro/input-preset";
import { RadioGroupPreset } from "../macro/radio-group-preset";
import { SelectPreset } from "../macro/select-preset";
import { SliderPreset } from "../macro/slider-preset";
import { SwitchPreset } from "../macro/switch-preset";
import { TextareaPreset } from "../macro/textarea-preset";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../micro/accordion";
import { Button } from "../micro/button";
import { Separator } from "../micro/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../micro/tabs";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../micro/tooltip";

const EMAIL_OPTIONS = [
  { value: "m@example.com", label: "m@example.com" },
  { value: "m@google.com", label: "m@google.com" },
  { value: "m@support.com", label: "m@support.com" },
];

const THEME_OPTIONS = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "System" },
];

export default function SettingsBlock() {
  const [isDeleteOpen, setIsDeleteOpen] = React.useState(false);

  const handleOpenDelete = React.useCallback(() => {
    setIsDeleteOpen(true);
  }, []);

  const handleCloseDelete = React.useCallback(() => {
    setIsDeleteOpen(false);
  }, []);

  return (
    <div className="container mx-auto max-w-4xl px-4 py-10 text-neutral-900 md:px-6 dark:text-neutral-100">
      <div className="mb-6 space-y-0.5">
        <h2 className="text-3xl font-bold tracking-tight">Settings</h2>
        <p className="text-neutral-500 dark:text-neutral-400">
          Manage your account and set email preferences.
        </p>
      </div>
      <Separator className="my-6" />

      <Tabs
        orientation="vertical"
        defaultValue="profile"
        className="flex flex-col gap-8 md:flex-row"
      >
        <aside className="w-full shrink-0 md:w-64">
          <TabsList className="flex h-auto w-full justify-start gap-2 bg-transparent p-0 ring-0 md:flex-col dark:bg-transparent dark:ring-0">
            <TabsTrigger value="profile" className="w-full justify-start">
              Profile
            </TabsTrigger>
            <TabsTrigger value="appearance" className="w-full justify-start">
              Appearance
            </TabsTrigger>
            <TabsTrigger value="notifications" className="w-full justify-start">
              Notifications
            </TabsTrigger>
            <TabsTrigger value="advanced" className="w-full justify-start">
              Advanced
            </TabsTrigger>
          </TabsList>
        </aside>

        <div className="flex-1">
          <TabsContent value="profile" className="mt-0">
            <div className="space-y-2">
              <h3 className="text-xl font-medium">Profile</h3>
              <p className="text-sm text-neutral-500 dark:text-neutral-400">
                This is how others will see you on the app.
              </p>
            </div>
            <Separator className="my-6" />

            <div className="flex flex-col gap-8">
              <InputPreset
                id="username"
                label="Username"
                placeholder="gladvn"
                defaultValue="johndoe"
                description="Public display name. Can be your real name or a pseudonym."
              />

              <SelectPreset
                id="email"
                label="Email"
                defaultValue="m@example.com"
                placeholder="Select a verified email to display"
                description="You can manage these emails in your account settings."
                options={EMAIL_OPTIONS}
              />

              <TextareaPreset
                id="bio"
                label="Bio"
                placeholder="Tell us a little bit about yourself..."
                defaultValue="I am a chill dev."
                className="min-h-25"
                description="You can @mention other users and organizations to link to them."
              />

              <Button type="button" className="w-fit">
                Update profile
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="appearance" className="mt-0">
            <div className="space-y-2">
              <h3 className="text-xl font-medium">Appearance</h3>
              <p className="text-sm text-neutral-500 dark:text-neutral-400">
                Customize the appearance of the app. Automatically switch
                between day and night themes.
              </p>
            </div>
            <Separator className="my-6" />

            <div className="flex flex-col gap-8">
              <RadioGroupPreset
                label="Theme"
                defaultValue="light"
                options={THEME_OPTIONS}
              />

              <SliderPreset
                defaultValue={[50]}
                label={
                  <div className="flex items-center gap-2">
                    <span>Interface size</span>
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger
                          render={
                            <InfoIcon className="size-4 text-neutral-500 dark:text-neutral-400" />
                          }
                        />
                        <TooltipContent>
                          Adjust the overall size of the UI
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </div>
                }
                description={<div className="text-right">Default (100%)</div>}
              />

              <Button type="button" className="w-fit">
                Save preferences
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="notifications" className="mt-0">
            <div className="space-y-2">
              <h3 className="text-xl font-medium">Notifications</h3>
              <p className="text-sm text-neutral-500 dark:text-neutral-400">
                Configure how you receive alerts.
              </p>
            </div>
            <Separator className="my-6" />

            <div className="flex flex-col gap-4">
              <SwitchPreset
                id="marketing-emails"
                label={
                  <span className="cursor-pointer text-base">
                    Marketing emails
                  </span>
                }
                description="Receive emails about new products, features, and more."
                className="items-center justify-between rounded-xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-900"
              />
              <SwitchPreset
                id="security-emails"
                defaultChecked
                label={
                  <span className="cursor-pointer text-base">
                    Security emails
                  </span>
                }
                description="Receive emails about your account activity and security."
                className="items-center justify-between rounded-xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-900"
              />
            </div>
          </TabsContent>

          <TabsContent value="advanced" className="mt-0">
            <div className="space-y-2">
              <h3 className="text-xl font-medium text-destructive-600 dark:text-destructive-400">
                Advanced
              </h3>
              <p className="text-sm text-neutral-500 dark:text-neutral-400">
                Danger zone and developer settings.
              </p>
            </div>
            <Separator className="my-6" />

            <Accordion className="w-full divide-y divide-neutral-200 dark:divide-neutral-800">
              <AccordionItem value="dev-mode">
                <AccordionTrigger>Developer Mode</AccordionTrigger>
                <AccordionContent>
                  Enable advanced debugging features and API access tokens in
                  your dashboard.
                  <div className="mt-4">
                    <Button
                      type="button"
                      variant="outline"
                      color="secondary"
                      size="sm"
                    >
                      Generate Token
                    </Button>
                  </div>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="data-export">
                <AccordionTrigger>Export Data</AccordionTrigger>
                <AccordionContent>
                  Download a complete archive of all your personal data, posts,
                  and settings in JSON format.
                </AccordionContent>
              </AccordionItem>
            </Accordion>

            <div className="mt-12 flex flex-col items-start gap-4 rounded-xl border border-destructive-200 bg-destructive-50 p-6 dark:border-destructive-800/70 dark:bg-destructive-950/50">
              <div className="space-y-1">
                <h4 className="font-semibold text-destructive-700 dark:text-destructive-300">
                  Delete Account
                </h4>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                  Permanently delete your account and all associated data. This
                  action cannot be undone.
                </p>
              </div>

              <Button
                type="button"
                color="destructive"
                onClick={handleOpenDelete}
              >
                <TrashIcon aria-hidden="true" /> Delete Account
              </Button>
              <ConfirmPreset
                open={isDeleteOpen}
                title="Are you absolutely sure?"
                description="This action cannot be undone. This will permanently delete your account and remove your data from our servers."
                noLabel="Cancel"
                yesLabel="Yes, delete account"
                yesColor="destructive"
                onNo={handleCloseDelete}
                onYes={handleCloseDelete}
              />
            </div>
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}
