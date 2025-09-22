function Comment({comment})
{
    return(
    <>
    <div class="row comment">
		<div class="col-md-1">
			<div class="avatar"><img src="https://www.gravatar.com/avatar/{{comment.username.id}}" /></div>

		</div>
		<div class="col-md-11">
			<div class="content">
				<span class="author">{comment.username}</span>
				<span class="date">{ comment.created }</span>
            </div>
		</div>
	</div>
    </>
    )
}

export default Comment