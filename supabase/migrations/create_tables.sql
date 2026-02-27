-- Supabase Schema for Cafe Productivity Survey

-- Create the survey_responses table
CREATE TABLE public.survey_responses (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    name TEXT NOT NULL,
    age INTEGER NOT NULL,
    education_level TEXT NOT NULL,
    visit_frequency TEXT NOT NULL,
    primary_reason TEXT NOT NULL,
    preferred_ambience TEXT NOT NULL,
    average_spending TEXT NOT NULL,
    focus_in_cafe TEXT NOT NULL,
    coffee_motivation TEXT NOT NULL,
    ambience_zone TEXT NOT NULL,
    additional_comments TEXT
);

-- Enable Row Level Security (RLS)
ALTER TABLE public.survey_responses ENABLE ROW LEVEL SECURITY;

-- Create a policy that allows anyone to insert data (anonymous submissions)
CREATE POLICY "Allow anonymous inserts" ON public.survey_responses
    FOR INSERT
    TO public
    WITH CHECK (true);

-- Create a policy that allows only authenticated users (admins) to view data
-- Assuming you have an admin role or just want to restrict read access
CREATE POLICY "Allow authenticated read access" ON public.survey_responses
    FOR SELECT
    TO authenticated
    USING (true);
