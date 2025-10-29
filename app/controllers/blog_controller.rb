class BlogController < ApplicationController
  def index
    @blog = Blog.all
  end

  def show
    @blog = Blog.where(params[:id])
  end

  def new 
    @blog = Blog.new
  end

  def create
    @blog = Blog.new(title: "...", description: "...", url: "...")
    if @blog.save
      redirect_to @blog
    else
      render :new, status: :unprocessable_entity
    end
  end
end
