with sel as (select
dv.df07_value as kust,
dv18.df07_value as pokazatel,
dv2.df07_value as product,
dv3.df07_value as mestorozhdenie,
dv4.df07_value as uchnedr,
dv5.df07_value as skvazhina,
dv6.df07_value as jan,
dv7.df07_value as feb,
dv8.df07_value as march,
dv9.df07_value as apr,
dv10.df07_value as may,
dv11.df07_value as jun,
dv12.df07_value as jul,
dv13.df07_value as aug,
dv14.df07_value as sep,
dv15.df07_value as oct,
dv16.df07_value as nov,
dv17.df07_value as dece
from df.df07_value dv
join df.df07_value as dv2
	on
	dv.df07_row_id = dv2.df07_row_id and dv2.df07_id = dv.df07_id
join df.df07_value as dv3
	on
	dv.df07_row_id = dv3.df07_row_id and dv3.df07_id = dv.df07_id
join df.df07_value as dv4
	on
	dv.df07_row_id = dv4.df07_row_id and dv4.df07_id = dv.df07_id
join df.df07_value as dv5
	on
	dv.df07_row_id = dv5.df07_row_id and dv5.df07_id = dv.df07_id
join df.df07_value as dv6
	on
	dv.df07_row_id = dv6.df07_row_id and dv6.df07_id = dv.df07_id
join df.df07_value as dv7
	on
	dv.df07_row_id = dv7.df07_row_id and dv7.df07_id = dv.df07_id
join df.df07_value as dv8
	on
	dv.df07_row_id = dv8.df07_row_id and dv8.df07_id = dv.df07_id
join df.df07_value as dv9
	on
	dv.df07_row_id = dv9.df07_row_id and dv9.df07_id = dv.df07_id
join df.df07_value as dv10
	on
	dv.df07_row_id = dv10.df07_row_id and dv10.df07_id = dv.df07_id
	join df.df07_value as dv11
	on
	dv.df07_row_id = dv11.df07_row_id and dv11.df07_id = dv.df07_id
join df.df07_value as dv12
	on
	dv.df07_row_id = dv12.df07_row_id and dv12.df07_id = dv.df07_id
join df.df07_value as dv13
	on
	dv.df07_row_id = dv13.df07_row_id and dv13.df07_id = dv.df07_id
join df.df07_value as dv14
	on
	dv.df07_row_id = dv14.df07_row_id and dv14.df07_id = dv.df07_id
join df.df07_value as dv15
	on
	dv.df07_row_id = dv15.df07_row_id and dv15.df07_id = dv.df07_id
join df.df07_value as dv16
	on
	dv.df07_row_id = dv16.df07_row_id and dv16.df07_id = dv.df07_id
join df.df07_value as dv17
	on
	dv.df07_row_id = dv17.df07_row_id and dv17.df07_id = dv.df07_id
join df.df07_value as dv18
	on
	dv.df07_row_id = dv18.df07_row_id and dv18.df07_id = dv.df07_id
where
dv.df07_attrib_id = (select df07_attrib_id from df.df07_attribute where df07_attrib_name = 'L')
	and dv18.df07_attrib_id = (select df07_attrib_id from df.df07_attribute where df07_attrib_name = 'B')
	and dv2.df07_attrib_id = (select df07_attrib_id from df.df07_attribute where df07_attrib_name = 'D')
	and dv3.df07_attrib_id = (select df07_attrib_id from df.df07_attribute where df07_attrib_name = 'F')
	and dv4.df07_attrib_id = (select df07_attrib_id from df.df07_attribute where df07_attrib_name = 'H')
	and dv5.df07_attrib_id = (select df07_attrib_id from df.df07_attribute where df07_attrib_name = 'J')
	and dv6.df07_attrib_id = (select df07_attrib_id from df.df07_attribute where df07_attrib_name = 'january_2024')
	and dv7.df07_attrib_id = (select df07_attrib_id from df.df07_attribute where df07_attrib_name = 'february_2024')
	and dv8.df07_attrib_id = (select df07_attrib_id from df.df07_attribute where df07_attrib_name = 'march_2024')
	and dv9.df07_attrib_id = (select df07_attrib_id from df.df07_attribute where df07_attrib_name = 'april_2024')
	and dv10.df07_attrib_id = (select df07_attrib_id from df.df07_attribute where df07_attrib_name = 'may_2024')
	and dv11.df07_attrib_id = (select df07_attrib_id from df.df07_attribute where df07_attrib_name = 'june_2024')
	and dv12.df07_attrib_id = (select df07_attrib_id from df.df07_attribute where df07_attrib_name = 'july_2024')
	and dv13.df07_attrib_id = (select df07_attrib_id from df.df07_attribute where df07_attrib_name = 'august_2024')
	and dv14.df07_attrib_id = (select df07_attrib_id from df.df07_attribute where df07_attrib_name = 'september_2024')
	and dv15.df07_attrib_id = (select df07_attrib_id from df.df07_attribute where df07_attrib_name = 'october_2024')
	and dv16.df07_attrib_id = (select df07_attrib_id from df.df07_attribute where df07_attrib_name = 'november_2024')
	and dv17.df07_attrib_id = (select df07_attrib_id from df.df07_attribute where df07_attrib_name = 'december_2024')
	and dv18.df07_value = 'Закачка газа, тыс.м3'
	and dv2.df07_value= 'Закачка газа (ВГВ)'
	and dv.df07_id=45
)
select distinct(mestorozhdenie), product, uchnedr,
sum(jan::numeric) over (partition by mestorozhdenie,uchnedr)*1000 as jan,
sum(feb::numeric) over (partition by mestorozhdenie,uchnedr)*1000 as feb,
sum(march::numeric) over (partition by mestorozhdenie,uchnedr)*1000 as march,
sum(apr::numeric) over (partition by mestorozhdenie,uchnedr)*1000 as apr,
sum(may::numeric) over (partition by mestorozhdenie,uchnedr)*1000 as may,
sum(jun::numeric) over (partition by mestorozhdenie,uchnedr)*1000 as jun,
sum(jul::numeric) over (partition by mestorozhdenie,uchnedr)*1000 as jul,
sum(aug::numeric) over (partition by mestorozhdenie,uchnedr)*1000 as aug,
sum(sep::numeric) over (partition by mestorozhdenie,uchnedr)*1000 as sep,
sum(oct::numeric) over (partition by mestorozhdenie,uchnedr)*1000 as oct,
sum(nov::numeric) over (partition by mestorozhdenie,uchnedr)*1000 as nov,
sum(dece::numeric) over (partition by mestorozhdenie,uchnedr)*1000 as dece
from sel
