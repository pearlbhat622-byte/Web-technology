<?php

namespace App\Http\Controllers;

class StudentController extends Controller
{
    public function index()
    {
        $name = "Pearl Bhat";

        return view('student', compact('name'));
    }
}