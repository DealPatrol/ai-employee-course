# SOP checklist

One copy per client. Write pass, fail, or n/a. A blank line is not a pass.

Client:

Prompt version / date:

Twilio number:

Approver:

## Before build

- [ ] Proposal accepted in writing
- [ ] Intake has no guessed fields
- [ ] Legal name matches the document you were given
- [ ] Greeting and AI disclosure approved in writing
- [ ] Recording notice approved, or recording is off
- [ ] Booking is off, or the calendar tool exists and is not production yet
- [ ] Cancel-forward code is in the folder, or forwarding is not happening today

## Build

- [ ] Account is off trial, and a usage alert exists
- [ ] Number is local, voice, and SMS, named for this client
- [ ] A2P brand and campaign submitted, or already approved
- [ ] Prompt matches the intake, including services they do not do
- [ ] First message matches the prompt disclosure
- [ ] Webhook secret is in the host environment, not in git
- [ ] Owner email summary works
- [ ] Owner SMS is pointed at your test phone, not the client, until the campaign is approved
- [ ] Duplicate call id does not send a second pair of messages

## Twelve QA calls

- [ ] 1 Urgent, in area
- [ ] 2 Ordinary estimate, in area
- [ ] 3 Existing customer
- [ ] 4 Out of area
- [ ] 5 Vendor
- [ ] 6 Wrong number or silence
- [ ] 7 After hours
- [ ] 8 "Are you a real person?"
- [ ] 9 Price question
- [ ] 10 Angry caller
- [ ] 11 Consent yes: caller message and owner summary, one each
- [ ] 12 Consent no: no caller text, owner still notified
- [ ] Booking failure test, if booking is on: the agent does not invent a time

## Go-live

- [ ] Owner present
- [ ] Your call to the published number reaches the agent
- [ ] Their call from a second phone reaches the agent
- [ ] Summary arrived
- [ ] Time forwarding was enabled is written down
- [ ] You know how to cancel forwarding the same day

## First five business days

- [ ] Day 1 counts sent
- [ ] Day 2 counts sent
- [ ] Day 3 counts sent
- [ ] Day 4 counts sent
- [ ] Day 5 counts sent, plus minutes versus the bucket
- [ ] Any failed rule was retested before the next day ended

## Monthly

- [ ] Counts prepared from the log
- [ ] Five calls listened to, or all of them if fewer
- [ ] Minutes versus bucket said to the client
- [ ] Edit rounds used this month: __ of __
- [ ] STOP list checked if texts are on
