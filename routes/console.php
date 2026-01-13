<?php

use Illuminate\Support\Facades\Schedule;

Schedule::command('report:daily-sales')->dailyAt('23:59');