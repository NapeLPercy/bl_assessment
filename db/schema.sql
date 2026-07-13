DROP TABLE IF EXISTS activity CASCADE;
DROP TABLE IF EXISTS student CASCADE;
DROP TABLE IF EXISTS study_group CASCADE;


CREATE TABLE study_group (
    id UUID PRIMARY KEY,
    name TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);


CREATE TABLE student (
    id UUID PRIMARY KEY,
    study_group_id UUID NOT NULL,
    name TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT fk_student_group
        FOREIGN KEY (study_group_id)
        REFERENCES study_group(id)
        ON DELETE CASCADE
);


CREATE TABLE activity (
    id UUID PRIMARY KEY,
    student_id UUID NOT NULL,
    type TEXT NOT NULL,
    score INTEGER,
    idempotency_key UUID NOT NULL UNIQUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT fk_activity_student
        FOREIGN KEY (student_id)
        REFERENCES student(id)
        ON DELETE CASCADE,

    CONSTRAINT valid_activity_type CHECK (
        type IN (
            'lesson_completed',
            'quiz_attempted',
            'note_added'
        )
    ),

    CONSTRAINT valid_score CHECK (
        (
            type = 'quiz_attempted'
            AND score BETWEEN 0 AND 100
        )
        OR
        (
            type != 'quiz_attempted'
            AND score IS NULL
        )
    )
);


--- Aggregration funtion 

--stats
CREATE OR REPLACE FUNCTION get_group_stats(group_uuid UUID)
RETURNS TABLE (
    student_id UUID,
    student_name TEXT,
    total_activities BIGINT,
    lesson_completed_count BIGINT,
    quiz_attempted_count BIGINT,
    note_added_count BIGINT,
    average_quiz_score NUMERIC,
    last_active TIMESTAMPTZ
)
LANGUAGE SQL
AS $$
SELECT
    s.id,
    s.name,

    COUNT(a.id) AS total_activities,

    COUNT(*) FILTER (
        WHERE a.type = 'lesson_completed'
    ) AS lesson_completed_count,

    COUNT(*) FILTER (
        WHERE a.type = 'quiz_attempted'
    ) AS quiz_attempted_count,

    COUNT(*) FILTER (
        WHERE a.type = 'note_added'
    ) AS note_added_count,

    AVG(a.score) FILTER (
        WHERE a.type = 'quiz_attempted'
    ) AS average_quiz_score,

    MAX(a.created_at) AS last_active

FROM student s

LEFT JOIN activity a
ON s.id = a.student_id

WHERE s.study_group_id = group_uuid

GROUP BY
    s.id,
    s.name

ORDER BY
    s.name;
$$;

--group activities chart
create or replace function get_group_activity_chart(p_group_id uuid)
returns table (date date,activities bigint)
language sql
stable
as $$
select
    d.day::date as date,
    count(a.id) as activities
from generate_series(
        current_date - interval '13 days',
        current_date,
        interval '1 day'
     ) as d(day)
left join student s
    on s.study_group_id = p_group_id
left join activity a
    on a.student_id = s.id
   and a.created_at::date = d.day::date
group by d.day
order by d.day;
$$;

