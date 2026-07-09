with months as (
	select 'january' as month_name, '01' as month_num
	union all select 'february', '02'
	union all select 'march', '03'
	union all select 'april', '04'
	union all select 'may', '05'
	union all select 'june', '06'
	union all select 'july', '07'
	union all select 'august', '08'
	union all select 'september', '09'
	union all select 'october', '10'
	union all select 'november', '11'
	union all select 'december', '12'
)
select
	CONCAT(
        SUBSTRING(attr.df06_attrib_name, position('_' in attr.df06_attrib_name) + 1),
        '-',
        mon.month_num
    ) as report_month,
	SUM(cast(t.df06_value as numeric)) as total_value
from
	df.df06_value t
inner join df.df06_attribute attr on
	t.df06_attrib_id = attr.df06_attrib_id
inner join months mon on
	left(attr.df06_attrib_name, position('_' in attr.df06_attrib_name) - 1) = mon.month_name
inner join df.df06_entity entity on
	t.df06_id = entity.df06_id
inner join df.df06_value t2 on
	t.df06_row_id = t2.df06_row_id
	and t2.df06_attrib_id = :investment_project_attrib_id
	and t2.df06_value in :parents -- Фильтрация по инвестиционному проекту
inner join df.df06_value t3 on
	t.df06_row_id = t3.df06_row_id
	and t3.df06_attrib_id = :attrib_id
	and t3.df06_value = :category -- Фильтрация по категории
where 1=1
    and attr.df06_attrib_name in :month_of_report_date -- Фильтрация по месяцам
	and entity.df06_start_period = :monitoring_start_period -- Фильтрация по мониторингу
	and entity.df06_plan_type = :monitoring_plan_type -- Фильтрация по мониторингу
group by
	attr.df06_attrib_name,
	entity.df06_start_period,
	entity.df06_plan_type,
	mon.month_num
order by
	report_month desc;
