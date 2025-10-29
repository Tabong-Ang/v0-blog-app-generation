class BlogController < ApplicationController
  def index
    @blog = Blog.all
  end

  def show
    @blog = Blog.find(prams[:id])
  end
end
