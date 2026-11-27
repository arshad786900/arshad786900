# message-sorter

When you send a long message (80+ words or 500+ characters), Claude holds it instead of acting.
It replies with Goal, Facts and Asks. It adds up to 3 questions only when something could be
read two ways. Then it gives a clear version for you to confirm. Short messages and slash
commands pass through untouched. Edit MIN_WORDS / MIN_CHARS in hooks/register.ts to change
the threshold.
